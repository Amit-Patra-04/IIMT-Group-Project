import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown, PlayCircle } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

const HERO_PLATES = [
  {
    id: '01',
    label: 'Academic Colonnade',
    caption: 'Main Academic Courtyard · Kantabada, Bhubaneswar',
    image: '/images/campus/campus3.jpg',
    inset: '/images/campus/lib1.jpg',
    insetTitle: 'Learning Resource Centre',
  },
  {
    id: '02',
    label: 'Resource Library',
    caption: '5,000+ Volumes & 25 National / International Journals',
    image: '/images/campus/lib1.jpg',
    inset: '/images/labs/campus9.jpg',
    insetTitle: 'Central Computing Facility',
  },
  {
    id: '03',
    label: '10-Acre Green Campus',
    caption: 'Tranquil, Pollution-Free Campus 20 km from Bhubaneswar Station',
    image: '/images/campus/campus4.jpg',
    inset: '/images/campus/campus3.jpg',
    insetTitle: 'Academic Infrastructure',
  },
  {
    id: '04',
    label: 'Computing & Labs',
    caption: '100+ Networked Workstations Across Multi-OS Environments',
    image: '/images/labs/campus9.jpg',
    inset: '/images/labs/mech1.png',
    insetTitle: 'Engineering Workshops',
  },
];

const HERO_INDEX = [
  {
    roman: 'I',
    label: 'Institutional Heritage',
    value: 'Established 2007 · Kaizen Ethos',
    to: '/about',
  },
  {
    roman: 'II',
    label: 'Academic Programmes',
    value: 'B.Tech · M.Tech · MBA · MCA',
    to: '/academics',
  },
  {
    roman: 'III',
    label: 'Regulatory & Global',
    value: 'AICTE · BPUT · UNESCO UniTwin',
    to: '/achievements',
  },
  {
    roman: 'IV',
    label: 'Career & Development',
    value: 'SD&P Cell · Merit Endowments',
    to: '/placement',
  },
];

export default function Hero() {
  const [activePlate, setActivePlate] = useState(0);

  const heroRef = useRef(null);
  const metaRef = useRef(null);
  const lineRefs = useRef([]);
  const accentLineRef = useRef(null);
  const bodyRef = useRef(null);
  const ctaRef = useRef(null);
  const mainFrameRef = useRef(null);
  const mainImgRef = useRef(null);
  const insetFrameRef = useRef(null);
  const indexStripRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActivePlate((prev) => (prev + 1) % HERO_PLATES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        metaRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.6 }
      )
        .fromTo(
          lineRefs.current,
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.11 },
          '-=0.35'
        )
        .fromTo(
          accentLineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.75, ease: 'power2.inOut' },
          '-=0.45'
        )
        .fromTo(
          [bodyRef.current, ctaRef.current],
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 },
          '-=0.45'
        )
        .fromTo(
          mainFrameRef.current,
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 1.05, ease: 'power3.inOut' },
          '-=0.85'
        )
        .fromTo(
          mainImgRef.current,
          { scale: 1.08 },
          { scale: 1, duration: 1.2, ease: 'power2.out' },
          '-=1.0'
        )
        .fromTo(
          insetFrameRef.current,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          '-=0.6'
        )
        .fromTo(
          indexStripRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          '-=0.45'
        );

      gsap.to(mainImgRef.current, {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(insetFrameRef.current, {
        y: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion() || !mainImgRef.current) return;
    gsap.fromTo(
      mainImgRef.current,
      { opacity: 0.7, scale: 1.04 },
      { opacity: 1, scale: 1, duration: 0.75, ease: 'power2.out' }
    );
  }, [activePlate]);

  const current = HERO_PLATES[activePlate];

  return (
    <section
      ref={heroRef}
      className="relative bg-gradient-to-br from-[#101D35] via-[#132645] to-[#183D66] text-white border-b border-[#C6A46A]/25 overflow-hidden"
    >
      {/* Subtle architectural background grid hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10"
      >
        <div className="h-full w-full border-x border-white/[0.06] grid grid-cols-12">
          <div className="col-span-7 border-r border-white/[0.05] hidden lg:block" />
        </div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 lg:pt-16 pb-10">
        {/* Top Editorial Masthead Row */}
        <div
          ref={metaRef}
          className="flex flex-col lg:flex-row flex-wrap items-center justify-between gap-3 pb-5 mb-8 sm:mb-12 border-b border-white/15 text-center lg:text-left"
        >
          <div className="flex items-center justify-center lg:justify-start gap-3">
            <span className="hidden sm:inline-block h-[1px] w-8 bg-[#C6A46A] shrink-0" />
            <span className="text-xs sm:text-[13px] uppercase tracking-[0.18em] text-[#C6A46A] font-semibold">
              Interscience Institute of Management &amp; Technology · Est. 2007
            </span>
          </div>
          <div className="flex items-center justify-center gap-3 text-xs sm:text-[13px] uppercase tracking-[0.16em] text-white/75 font-medium">
            <span>Kantabada, Bhubaneswar</span>
            <span className="text-[#C6A46A]" aria-hidden="true">
              /
            </span>
            <span className="text-white font-semibold">AICTE &amp; BPUT</span>
          </div>
        </div>

        {/* Main Asymmetric Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 Cols — Monumental Typography & Actions */}
          <div className="lg:col-span-7 lg:pr-6 text-center lg:text-left">
            <h1 className="font-serif text-[2.25rem] sm:text-5xl md:text-6xl xl:text-[4.55rem] leading-[1.06] tracking-[-0.02em] font-medium text-white">
              <span className="block overflow-hidden pb-1">
                <span
                  ref={(el) => {
                    lineRefs.current[0] = el;
                  }}
                  className="block"
                >
                  Building Knowledge.
                </span>
              </span>

              <span className="block overflow-hidden pb-2">
                <span
                  ref={(el) => {
                    lineRefs.current[1] = el;
                  }}
                  className="block"
                >
                  Inspiring{' '}
                  <span className="relative inline-block italic font-normal text-[#C6A46A]">
                    Excellence.
                    <span
                      ref={accentLineRef}
                      aria-hidden="true"
                      className="absolute left-0 -bottom-0.5 w-full h-[2px] bg-[#C6A46A] origin-left"
                    />
                  </span>
                </span>
              </span>

              <span className="block overflow-hidden pb-1">
                <span
                  ref={(el) => {
                    lineRefs.current[2] = el;
                  }}
                  className="block"
                >
                  Shaping Futures.
                </span>
              </span>
            </h1>

            <div
              ref={bodyRef}
              className="mt-6 sm:mt-8 pt-4 lg:pt-0 lg:pl-5 border-t-2 lg:border-t-0 lg:border-l-2 border-[#C6A46A] max-w-xl mx-auto lg:mx-0"
            >
              <p className="text-base sm:text-lg text-[#F7F6F2]/90 leading-relaxed font-light">
                Empowering the next generation through quality education, innovation,
                professional development, and industry-oriented learning across Engineering,
                Management, and Computer Applications.
              </p>
            </div>

            <div ref={ctaRef} className="mt-8 sm:mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-3.5 sm:gap-5">
              <Link
                to="/about"
                className="group w-full sm:w-auto justify-center inline-flex items-center gap-2.5 bg-[#C6A46A] hover:bg-[#D9BE8C] text-[#101D35] text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] px-6 sm:px-7 py-3.5 sm:py-4 transition-all duration-300"
              >
                <span>Explore IIMT</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/academics"
                className="group w-full sm:w-auto justify-center inline-flex items-center gap-2.5 bg-white/5 hover:bg-white text-white hover:text-[#101D35] border border-white/30 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] px-6 sm:px-7 py-3.5 sm:py-4 transition-all duration-300"
              >
                <span>Explore Programs</span>
                <ArrowRight className="w-4 h-4 text-[#C6A46A] group-hover:text-[#101D35] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <a
                href="#institutional-intro"
                className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-[#C6A46A] transition-colors py-2 ml-0 sm:ml-2"
              >
                <PlayCircle className="w-4 h-4 text-[#C6A46A]" />
                <span>Scroll Tour</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right 5 Cols — Curated Photographic Stage */}
          <div className="lg:col-span-5 relative">
            <div className="relative md:pb-12">
              {/* Primary Architectural Photograph */}
              <div
                ref={mainFrameRef}
                className="relative aspect-[4/3] sm:aspect-[5/4] bg-[#091120] overflow-hidden border-4 border-[#F7F6F2]/90 shadow-2xl"
              >
                <img
                  ref={mainImgRef}
                  src={current.image}
                  alt={current.caption}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101D35]/95 via-[#101D35]/60 to-transparent pt-12 pb-4 px-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#C6A46A] font-semibold">
                      Plate {current.id} · {current.label}
                    </p>
                    <p className="text-sm text-white font-medium mt-0.5">
                      {current.caption}
                    </p>
                  </div>
                </div>
              </div>

              {/* Overlapping Secondary Inset Frame (safe inward offset on tablet) */}
              <div
                ref={insetFrameRef}
                className="hidden md:block absolute left-3 lg:-left-6 bottom-0 w-48 lg:w-52 bg-[#F7F6F2] p-2 border border-white/40 shadow-2xl z-20"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#101D35]">
                  <img
                    src={current.inset}
                    alt={current.insetTitle}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-2 pb-1 px-1 flex items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-[0.12em] text-[#101D35] font-semibold truncate">
                    {current.insetTitle}
                  </span>
                  <span className="h-1.5 w-1.5 bg-[#C6A46A] shrink-0" />
                </div>
              </div>

              {/* Vertical Coordinate Tag */}
              <div
                aria-hidden="true"
                className="hidden xl:flex absolute -right-7 top-8 origin-top-left rotate-90 text-[11px] uppercase tracking-[0.22em] text-white/60 font-medium whitespace-nowrap"
              >
                20.24° N · 85.72° E · BHUBANESWAR
              </div>
            </div>

            {/* Interactive Plate Selector */}
            <div className="mt-4 md:mt-2 md:pl-56 lg:pl-52 flex items-center justify-between gap-2 border-t border-white/15 pt-3">
              <div className="flex items-center gap-1.5">
                {HERO_PLATES.map((plate, idx) => {
                  const active = idx === activePlate;
                  return (
                    <button
                      key={plate.id}
                      type="button"
                      onClick={() => setActivePlate(idx)}
                      aria-label={`View campus plate ${plate.id}: ${plate.label}`}
                      className={`px-3 py-1.5 text-xs font-semibold tracking-wider transition-colors ${
                        active
                          ? 'bg-[#C6A46A] text-[#101D35]'
                          : 'bg-white/5 text-white/75 hover:text-white'
                      }`}
                    >
                      {plate.id}
                    </button>
                  );
                })}
              </div>
              <span className="text-xs sm:text-sm text-white/80 truncate">{current.label}</span>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Architectural Index Strip */}
        <div
          ref={indexStripRef}
          className="mt-10 sm:mt-14 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {HERO_INDEX.map((item) => (
            <Link
              key={item.roman}
              to={item.to}
              className="group flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-2 sm:gap-3.5 hover:opacity-95 transition-opacity"
            >
              <span className="font-serif italic text-xl text-[#C6A46A] leading-none pt-0.5">
                {item.roman}.
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-white/65 font-semibold">
                  {item.label}
                </p>
                <p className="text-sm sm:text-base font-medium text-white group-hover:text-[#C6A46A] mt-0.5 transition-colors">
                  {item.value}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
