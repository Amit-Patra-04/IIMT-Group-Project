import { Link } from 'react-router-dom';
import { Compass, Target, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import { INSTITUTION } from '../data/institutionalInfo';

export default function VisionMission() {
  return (
    <div>
      <PageHeader
        eyebrow="Purpose & Philosophy"
        title="Vision & Mission"
        subtitle="Guided by entrepreneurship, excellence, professionalism, and the spirit of Kaizen since 2007."
        breadcrumb="Vision & Mission"
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#101D35] text-white p-8 sm:p-12 border-t-4 border-[#C6A46A]">
            <div className="h-12 w-12 bg-[#183D66] flex items-center justify-center text-[#C6A46A] mb-6">
              <Compass className="w-6 h-6" />
            </div>
            <p className="text-xs sm:text-[13px] uppercase tracking-[0.2em] text-[#C6A46A] font-semibold mb-3">
              Our Vision
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-snug text-white">
              &ldquo;{INSTITUTION.vision}&rdquo;
            </h2>
          </div>

          <div className="bg-white text-[#101D35] p-8 sm:p-12 border border-[#101D35]/12 border-t-4 border-[#183D66]">
            <div className="h-12 w-12 bg-[#F7F6F2] flex items-center justify-center text-[#183D66] mb-6">
              <Target className="w-6 h-6" />
            </div>
            <p className="text-xs sm:text-[13px] uppercase tracking-[0.2em] text-[#183D66] font-semibold mb-3">
              Our Mission
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-snug text-[#101D35]">
              &ldquo;{INSTITUTION.mission}&rdquo;
            </h2>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white border-t border-[#101D35]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Institutional Ethos"
            title="Our Guiding Principles"
            subtitle="Three pillars shaping academic delivery and character formation at IIMT Bhubaneswar."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Our Philosophy',
                text: 'Interscience Institute of Management & Technology (IIMT), Bhubaneswar started in 2007 by a team of dedicated academicians with the motto to impart all-round education in management and technology.',
              },
              {
                title: 'Academic Principles',
                text: 'Built on the principles of entrepreneurship, excellence, and professionalism, the institute imparts quality technical and business education focused on producing responsible leaders.',
              },
              {
                title: 'Broad-Based Education',
                text: 'A broad-based education prepares students for life without losing their areas of specialization and competence, creating a conducive environment for students to blossom into complete individuals.',
              },
            ].map((item, idx) => (
              <div key={item.title} className="bg-[#F7F6F2] border border-[#101D35]/10 p-7">
                <span className="font-serif text-2xl text-[#C6A46A]">0{idx + 1}</span>
                <h3 className="font-serif text-xl sm:text-2xl text-[#101D35] mt-3 mb-3">{item.title}</h3>
                <p className="text-sm sm:text-base text-[#555E6B] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center lg:justify-start">
            <Link
              to="/academics"
              className="inline-flex items-center justify-center gap-2 bg-[#101D35] hover:bg-[#183D66] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] px-6 py-3.5 transition-colors"
            >
              <span>Explore Academic Programmes</span>
              <ArrowRight className="w-4 h-4 text-[#C6A46A]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
