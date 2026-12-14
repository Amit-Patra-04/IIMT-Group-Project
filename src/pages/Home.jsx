import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Building,
  Compass,
  Globe,
  GraduationCap,
  Award,
  CheckCircle2,
  PlayCircle,
  X,
  Mail,
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ProgramCard from '../components/ProgramCard';
import NewsCard from '../components/NewsCard';
import ImageGallery from '../components/ImageGallery';
import ProjectSimulation from '../components/ProjectSimulation';
import { PROGRAMS } from '../data/programs';
import { OFFICIAL_NOTICES } from '../data/announcements';
import {
  LEADERSHIP,
  AFFILIATIONS,
  LECTURE_NOTES,
  RECRUITERS,
  INTERNSHIP_PARTNERS,
  CAMPUS_GALLERY,
  VIRTUAL_TOUR_MEDIA,
} from '../data/institutionalInfo';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';
import { animateRevealUp, animateClipReveal, animateCounter } from '../animations/animationUtils';

const WHY_CHOOSE = [
  {
    icon: GraduationCap,
    title: 'Academic Excellence',
    desc: 'Outcome-based B.Tech, M.Tech, MBA, and MCA curricula affiliated to BPUT Odisha and approved by AICTE, guided by Ph.D. scholars and senior academicians.',
  },
  {
    icon: Compass,
    title: 'Industry-Oriented Learning',
    desc: 'Hands-on laboratory training across multi-OS computing clusters, engineering workshops, live projects, and corporate case methodologies.',
  },
  {
    icon: Briefcase,
    title: 'Professional Development',
    desc: 'Dedicated Self Development & Placement (SD&P) Cell cultivating aptitude, communicative English, leadership, and professional ethics.',
  },
  {
    icon: Building,
    title: 'Career Preparation',
    desc: 'Structured internships, industrial visits, resume workshops, and campus recruitment interface with established national and regional recruiters.',
  },
  {
    icon: Award,
    title: 'Innovation & Entrepreneurship',
    desc: "Campus Institution's Innovation Council (IIC) under Ministry of Education norms, alongside endowment awards and start-up mentorship.",
  },
  {
    icon: Globe,
    title: 'Institutional Collaborations',
    desc: 'UNESCO UniTwin partnership, international MoUs in Romania and China, World Skill Center (Govt. of Odisha), AIMS, ISTD, NHRD, and BPGVS.',
  },
];

export default function Home() {
  const pageRef = useRef(null);
  const introTriggerRef = useRef(null);
  const introClipRef = useRef(null);
  const whyGridRef = useRef(null);
  const counterYearsRef = useRef(null);
  const counterSeatsRef = useRef(null);
  const counterBooksRef = useRef(null);

  const [selectedCert, setSelectedCert] = useState(null);
  const [newsletterMsg, setNewsletterMsg] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onNewsletterSubmit = (data) => {
    setNewsletterMsg(
      `Thank you (${data.email}). Newsletter subscription requests require backend mail-list integration; meanwhile, you can download the official IIMT Brochure directly.`
    );
    reset();
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      animateClipReveal(introClipRef.current, introTriggerRef.current);
      animateRevealUp('.why-card', whyGridRef.current, { stagger: 0.08, y: 26 });
      animateCounter(counterYearsRef.current, 2007, '');
      animateCounter(counterSeatsRef.current, 540, '+');
      animateCounter(counterBooksRef.current, 5000, '+');
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef}>
      {/* 1 & 2: AnnouncementBar & Navbar are in App Layout */}
      {/* 3: Hero Section */}
      <Hero />

      {/* 4: Institutional Introduction */}
      <section
        id="institutional-intro"
        ref={introTriggerRef}
        className="py-16 sm:py-24 bg-[#F7F6F2]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <SectionHeading
                eyebrow="Institutional Heritage · Est. 2007"
                title="Grounded in Entrepreneurship, Excellence & Professionalism"
                subtitle="Interscience Institute of Management & Technology (IIMT), Bhubaneswar was established in 2007 by committed academicians to deliver comprehensive education across Management and Engineering."
              />

              <p className="text-base sm:text-[17px] text-[#555E6B] leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Situated on a tranquil, pollution-free 10-acre green campus at Kantabada,
                Bhubaneswar, IIMT combines rigorous technical and business instruction with a
                broad-based education that prepares students for lifelong leadership. Affiliated
                with Biju Patnaik University of Technology (BPUT), Odisha and approved by AICTE,
                the institute is also a proud UNESCO UniTwin partner institute on Economic Systems
                &amp; Human Rights.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 pt-5 border-t border-[#101D35]/12 text-center lg:text-left">
                <div>
                  <p
                    ref={counterYearsRef}
                    className="font-serif text-3xl sm:text-4xl text-[#101D35] font-medium"
                  >
                    2007
                  </p>
                  <p className="text-sm text-[#555E6B] mt-1">Year Founded</p>
                </div>
                <div>
                  <p
                    ref={counterSeatsRef}
                    className="font-serif text-3xl sm:text-4xl text-[#183D66] font-medium"
                  >
                    540+
                  </p>
                  <p className="text-sm text-[#555E6B] mt-1">Approved Annual Intake</p>
                </div>
                <div>
                  <p
                    ref={counterBooksRef}
                    className="font-serif text-3xl sm:text-4xl text-[#C6A46A] font-medium"
                  >
                    5000+
                  </p>
                  <p className="text-sm text-[#555E6B] mt-1">Library Volumes</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-6">
                <Link
                  to="/about"
                  className="editorial-link text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#101D35]"
                >
                  <span>Read Institutional History</span>
                  <ArrowRight className="w-4 h-4 text-[#C6A46A]" />
                </Link>
                <Link
                  to="/vision-mission"
                  className="editorial-link text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#183D66]"
                >
                  <span>Vision &amp; Mission</span>
                  <ArrowRight className="w-4 h-4 text-[#C6A46A]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative">
                <div ref={introClipRef} className="aspect-[4/3] overflow-hidden bg-[#101D35]">
                  <img
                    src="/images/campus/campus4.jpg"
                    alt="IIMT Bhubaneswar Green Campus"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="hidden sm:block bg-[#101D35] text-white p-6 max-w-sm -mt-16 ml-auto mr-6 relative z-10 border-l-4 border-[#C6A46A] shadow-xl">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#C6A46A] font-semibold">
                    Kaizen Philosophy
                  </p>
                  <p className="font-serif text-lg mt-1.5 leading-snug">
                    &ldquo;Never-ending efforts for improvement involving teachers, students, and
                    staff alike.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5: Academic Programs (Swiper Interactive Slider) */}
      <section className="py-16 sm:py-24 bg-white border-y border-[#101D35]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Academic Programmes · 2026–27"
              title="Undergraduate & Postgraduate Disciplines"
              subtitle="Explore nine AICTE-approved and BPUT-affiliated degree programmes spanning Computer Science, AI & Machine Learning, Cyber Security, Core Engineering, Business Administration, and Computer Applications."
            />
            <Link
              to="/academics"
              className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#101D35] hover:bg-[#183D66] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors self-center lg:self-auto"
            >
              <span>View All 9 Programmes</span>
              <ArrowRight className="w-4 h-4 text-[#C6A46A]" />
            </Link>
          </div>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5500, disableOnInteraction: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-14"
          >
            {PROGRAMS.map((program) => (
              <SwiperSlide key={program.slug} className="h-auto">
                <ProgramCard program={program} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* 6: Why Choose IIMT? */}
      <section className="py-16 sm:py-24 bg-[#101D35] text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            dark
            eyebrow="Academic Distinction"
            title="Why Choose IIMT Bhubaneswar?"
            subtitle="Six foundational pillars defining our commitment to intellectual rigour, ethical leadership, and industry preparedness."
          />

          <div
            ref={whyGridRef}
            className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {WHY_CHOOSE.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="why-card bg-white/5 border border-white/10 p-7 hover:border-[#C6A46A]/60 transition-colors"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="h-12 w-12 bg-[#183D66] flex items-center justify-center text-[#C6A46A]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-serif text-xl text-white/35">0{idx + 1}</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl text-white mb-3">{item.title}</h3>
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7: Placement & Career Development (SD&P Cell) */}
      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Self Development & Placement (SD&P) Cell"
                title="Empowering Students for Careers, Leadership & Lifelong Success"
                subtitle="True education extends beyond earning a degree—cultivating communication clarity, technical competence, aptitude, and professional ethics."
              />

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm sm:text-[15px] text-[#252A32]">
                {[
                  'Career Development & Employability Training',
                  'Aptitude, Reasoning & Soft Skills',
                  'Summer Internships & Paid Training',
                  'Industry–Institute Interaction Cell (IIIC)',
                  'Corporate Sessions & Expert Talks',
                  'Resume & Interview Preparation',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A46A] shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-white border border-[#101D35]/10 p-5 flex flex-col sm:flex-row items-center text-center sm:text-left gap-4">
                <img
                  src="/images/leadership/smita.jpg"
                  alt="Ms. Smita Ray"
                  className="h-16 w-16 sm:h-20 sm:w-20 object-cover border border-[#101D35]/10 shrink-0"
                />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#C6A46A] font-semibold">
                    Professor-In-Charge (Training &amp; Placement)
                  </p>
                  <p className="font-serif text-lg sm:text-xl text-[#101D35]">Ms. Smita Ray</p>
                  <p className="text-xs sm:text-sm text-[#555E6B]">
                    Assistant Professor &amp; Head – Training &amp; Placement · MBA (HR)
                  </p>
                </div>
              </div>

              <div className="flex justify-center lg:justify-start">
                <Link
                  to="/placement"
                  className="inline-flex items-center justify-center gap-2 bg-[#101D35] hover:bg-[#183D66] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors"
                >
                  <span>Explore SD&amp;P Cell &amp; Recruiters</span>
                  <ArrowRight className="w-4 h-4 text-[#C6A46A]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="aspect-[16/10] overflow-hidden bg-[#101D35]">
                  <img
                    src="/images/placement/placement.jpg"
                    alt="IIMT Placement Drive"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[16/10] overflow-hidden bg-[#101D35]">
                  <img
                    src="/images/placement/7.jpg"
                    alt="Corporate Interaction Session"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="bg-white border border-[#101D35]/10 p-5 sm:p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-[#183D66] font-semibold mb-4">
                  Verified Corporate Recruiters &amp; Internship Partners
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 items-center">
                  {RECRUITERS.slice(0, 10).map((r) => (
                    <div
                      key={r.name}
                      className="h-14 border border-[#101D35]/10 bg-white p-2 flex items-center justify-center"
                      title={r.name}
                    >
                      <img
                        src={r.logo}
                        alt={r.name}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-[#101D35]/10 flex flex-wrap gap-2.5 items-center">
                  <span className="text-xs sm:text-sm text-[#555E6B] font-medium">
                    Internship Partners:
                  </span>
                  {INTERNSHIP_PARTNERS.slice(0, 5).map((p) => (
                    <span
                      key={p.name}
                      className="text-xs sm:text-sm px-2.5 py-1 bg-[#F7F6F2] text-[#101D35] border border-[#101D35]/10"
                    >
                      {p.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8: Campus Life Gallery */}
      <section className="py-16 sm:py-24 bg-white border-t border-[#101D35]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Campus Life & Facilities"
              title="A Stimulating Academic & Residential Community"
              subtitle="Explore our Kantabada campus, central resource library, computing laboratories, hostels, and student events."
            />
            <Link
              to="/campus-life"
              className="editorial-link text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#183D66] shrink-0 self-center lg:self-auto"
            >
              <span>Explore Campus Life</span>
              <ArrowRight className="w-4 h-4 text-[#C6A46A]" />
            </Link>
          </div>

          <ImageGallery items={CAMPUS_GALLERY} />
        </div>
      </section>

      {/* 9: Institutional Achievements & Affiliations */}
      <section className="py-16 sm:py-24 bg-[#F7F6F2] border-t border-[#101D35]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Recognitions, Memberships & Councils"
              title="Institutional Affiliations & Academic Associations"
              subtitle="Verified national and international memberships advancing research, innovation, management education, and traditional knowledge."
            />
            <Link
              to="/achievements"
              className="editorial-link text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#183D66] shrink-0 self-center lg:self-auto"
            >
              <span>All Achievements &amp; MoUs</span>
              <ArrowRight className="w-4 h-4 text-[#C6A46A]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AFFILIATIONS.map((aff) => (
              <div
                key={aff.id}
                className="bg-white border border-[#101D35]/10 p-6 flex flex-col justify-between hover:shadow-lg transition-shadow"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-14 w-14 border border-[#101D35]/10 p-1.5 bg-white flex items-center justify-center shrink-0">
                      <img
                        src={aff.logo}
                        alt={aff.title}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-[#C6A46A] font-semibold">
                        {aff.short}
                      </p>
                      <h3 className="font-serif text-lg sm:text-xl text-[#101D35] leading-snug">
                        {aff.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#183D66] mb-2">{aff.membership}</p>
                  <p className="text-sm sm:text-[15px] text-[#555E6B] leading-relaxed">{aff.description}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#101D35]/10">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(aff)}
                    className="editorial-link text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#101D35]"
                  >
                    <span>Inspect Recognition / Certificate</span>
                    <ArrowRight className="w-4 h-4 text-[#C6A46A]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10: IIMT Lecture Notes Editorial Book Showcase */}
      <section id="lecture-notes" className="py-16 sm:py-24 bg-[#183D66] text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            dark
            eyebrow="Institutional Publications"
            title="IIMT Lecture Notes Series"
            subtitle="IIMT Bhubaneswar is the first B-School in India to initiate an annual 'Lecture Note on Management', alongside its 2026 Engineering & Technology volume."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LECTURE_NOTES.map((book) => (
              <article
                key={book.title}
                className="bg-[#101D35] border border-white/10 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[3/4] bg-white/5 overflow-hidden mb-5 border border-white/10">
                    <img
                      src={book.image}
                      alt={book.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="inline-block text-xs uppercase tracking-[0.16em] text-[#C6A46A] font-semibold">
                    {book.year} · {book.series}
                  </span>
                  <h3 className="font-serif text-xl text-white mt-2">{book.title}</h3>
                  <p className="text-sm text-white/80 mt-2 leading-relaxed">{book.description}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-3">
                  {book.links.map((lnk) => (
                    <a
                      key={lnk.label}
                      href={lnk.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#C6A46A] hover:text-white transition-colors"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>{lnk.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11: Verified Academic Leadership Voices */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Academic Leadership"
            title="Messages from Institutional Leadership"
            subtitle="Verified perspectives from IIMT’s Chairman, Director, and Principal guiding our academic culture and student mentorship."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEADERSHIP.map((leader) => (
              <blockquote
                key={leader.name}
                className="bg-[#F7F6F2] border border-[#101D35]/10 p-7 flex flex-col justify-between"
              >
                <p className="font-serif text-lg sm:text-xl text-[#101D35] leading-relaxed italic">
                  &ldquo;{leader.excerpt}&rdquo;
                </p>

                <footer className="mt-6 pt-5 border-t border-[#101D35]/10 flex items-center gap-4">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    loading="lazy"
                    className="h-16 w-16 object-cover border border-[#101D35]/15 shrink-0"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#C6A46A] font-semibold">
                      {leader.role}
                    </p>
                    <p className="font-serif text-lg text-[#101D35] font-medium">
                      {leader.name}
                    </p>
                    <p className="text-xs sm:text-sm text-[#555E6B] line-clamp-2">{leader.credentials}</p>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 12: Virtual Campus Tour */}
      <section className="py-16 sm:py-24 bg-[#F7F6F2] border-t border-[#101D35]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Virtual Campus Tour & Open House"
              title="Experience IIMT Bhubaneswar"
              subtitle="Watch official campus walkthroughs, academic highlights, and career guidance sessions from the IIMT Open House media archive."
            />
            <a
              href={VIRTUAL_TOUR_MEDIA.youtubeChannel}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#101D35] hover:bg-[#183D66] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-5 py-3.5 transition-colors shrink-0 self-center lg:self-auto"
            >
              <PlayCircle className="w-4 h-4 text-[#C6A46A]" />
              <span>View All Videos on YouTube</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-[#101D35]/10 p-3 sm:p-4">
              <div className="aspect-video w-full bg-[#101D35]">
                <iframe
                  src={VIRTUAL_TOUR_MEDIA.youtubeEmbed}
                  title="IIMT Bhubaneswar Virtual Campus Tour"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <p className="px-2 pt-3 pb-1 text-sm text-[#555E6B]">
                Official IIMT Bhubaneswar Institutional Video (YouTube)
              </p>
            </div>

            <div className="bg-white border border-[#101D35]/10 p-3 sm:p-4">
              <div className="aspect-video w-full bg-[#101D35] overflow-hidden">
                <iframe
                  src={VIRTUAL_TOUR_MEDIA.facebookVideoEmbed}
                  title="IIMT Bhubaneswar Campus Video"
                  className="w-full h-full"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <p className="px-2 pt-3 pb-1 text-sm text-[#555E6B]">
                Campus Highlights &amp; Student Engagement (Official Facebook Video)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 13: News & Announcements */}
      <section className="py-16 sm:py-24 bg-white border-t border-[#101D35]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Official Notices & Circulars"
              title="Latest News, Approvals & Events"
              subtitle="Direct access to AICTE approvals, BPUT affiliations, academic events, and institutional circulars."
            />
            <Link
              to="/notices"
              className="editorial-link text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#183D66] shrink-0 self-center lg:self-auto"
            >
              <span>View All Notices</span>
              <ArrowRight className="w-4 h-4 text-[#C6A46A]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OFFICIAL_NOTICES.slice(0, 6).map((notice) => (
              <NewsCard key={notice.id} notice={notice} />
            ))}
          </div>
        </div>
      </section>

      {/* 14: Dedicated Group Project Simulation Section */}
      <ProjectSimulation embedded />

      {/* 15: Newsletter Subscription */}
      <section className="py-16 sm:py-20 bg-[#183D66] text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 text-center lg:text-left">
              <p className="text-xs sm:text-[13px] uppercase tracking-[0.2em] text-[#C6A46A] font-semibold mb-2">
                Stay Informed
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white">
                Subscribe for Institutional Bulletins &amp; Brochure Updates
              </h2>
              <p className="text-sm sm:text-base text-white/80 mt-2 max-w-xl mx-auto lg:mx-0">
                Receive admissions notifications, IIMT Gazette highlights, and academic event
                schedules.
              </p>
            </div>

            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit(onNewsletterSubmit)}
                className="flex flex-col sm:flex-row gap-3"
                noValidate
              >
                <div className="flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#C6A46A] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      id="newsletter-email"
                      type="email"
                      placeholder="Enter your email address"
                      {...register('email', {
                        required: 'Please enter an email address.',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Please enter a valid email address.',
                        },
                      })}
                      className="w-full bg-white text-[#101D35] pl-11 pr-4 py-3.5 text-sm sm:text-base focus:outline-none"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-xs sm:text-sm text-[#D9BE8C] mt-1.5 text-center sm:text-left">{errors.email.message}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="bg-[#C6A46A] hover:bg-[#D9BE8C] text-[#101D35] font-semibold text-xs sm:text-sm uppercase tracking-[0.16em] px-7 py-3.5 transition-colors shrink-0 w-full sm:w-auto"
                >
                  Subscribe
                </button>
              </form>

              {newsletterMsg && (
                <div className="mt-3 p-3.5 bg-[#101D35]/70 border border-[#C6A46A]/40 text-xs sm:text-sm text-white/90">
                  {newsletterMsg}{' '}
                  <a
                    href="https://www.iimt.ac.in/pdf/InformationBrochure.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#C6A46A] underline font-semibold"
                  >
                    Download IIMT Brochure (PDF)
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Affiliation Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[95] bg-[#101D35]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white max-w-2xl w-full border border-[#101D35]/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#101D35] text-white flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#C6A46A]">
                  {selectedCert.short}
                </p>
                <h3 className="font-serif text-xl">{selectedCert.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="p-1 text-white/75 hover:text-white"
                aria-label="Close certificate modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 bg-[#F7F6F2] flex flex-col items-center">
              <img
                src={selectedCert.certificate}
                alt={selectedCert.title}
                className="max-h-[55vh] w-auto object-contain border border-[#101D35]/10 bg-white"
              />
              <p className="text-sm font-semibold text-[#183D66] mt-4">
                {selectedCert.membership}
              </p>
              <p className="text-sm text-[#555E6B] text-center mt-1.5 leading-relaxed">
                {selectedCert.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
