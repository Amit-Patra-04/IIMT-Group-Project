import { BookOpen, Monitor, Home as HomeIcon, Utensils, Bus, Trophy } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import ImageGallery from '../components/ImageGallery';
import { CAMPUS_GALLERY } from '../data/institutionalInfo';

const FACILITIES = [
  {
    icon: HomeIcon,
    title: 'Separate Hostels',
    desc: 'Well-furnished separate hostel accommodation for boys and girls providing a disciplined, homely environment with dedicated wardens and affordable dining.',
  },
  {
    icon: BookOpen,
    title: 'Learning Resource Centre (Library)',
    desc: 'Hybrid print & electronic collection featuring over 5,000 books, 25 national & international journals, 100 project reports, e-journals, and Book Bank / CAS services.',
  },
  {
    icon: Monitor,
    title: 'Computer Centre & Campus LAN',
    desc: 'State-of-the-art computing centre with 100+ workstations networked on multi-OS servers (Windows & Linux/Ubuntu), SPSS, Oracle RDBMS, and high-speed leased connectivity.',
  },
  {
    icon: Utensils,
    title: 'Eco-Friendly Campus Canteen',
    desc: 'Hygienic and affordable on-campus dining monitored regularly by a joint committee of students and faculty members.',
  },
  {
    icon: Bus,
    title: 'Bhubaneswar City Transport',
    desc: 'Institute-operated buses plying across major routes of Bhubaneswar to the Kantabada campus for convenient daily transit of students and staff.',
  },
  {
    icon: Trophy,
    title: 'Sports & Student Clubs',
    desc: 'Annual Athletics Meet, Cricket tournaments, indoor games, and active student clubs including the Advertisement Club fostering year-round creative expression.',
  },
];

export default function CampusLife() {
  return (
    <div>
      <PageHeader
        eyebrow="10-Acre Green Campus · Kantabada"
        title="Campus Life & Infrastructure"
        subtitle="Located 20 km from Bhubaneswar Railway Station in a pollution-free 10-acre green setting designed for focused scholarship and holistic growth."
        breadcrumb="Campus Life"
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Campus Amenities"
            title="Facilities Supporting Academic & Student Well-Being"
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACILITIES.map((fac) => {
              const Icon = fac.icon;
              return (
                <div key={fac.title} className="bg-white border border-[#101D35]/10 p-7">
                  <div className="h-12 w-12 bg-[#101D35] text-[#C6A46A] flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#101D35] mb-2.5">{fac.title}</h3>
                  <p className="text-sm sm:text-base text-[#555E6B] leading-relaxed">{fac.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white border-t border-[#101D35]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Visual Archive"
            title="Campus, Library, Labs & Student Events"
            subtitle="Filter photographs across campus grounds, laboratories, resource centre, and academic gatherings."
          />
          <div className="mt-10">
            <ImageGallery items={CAMPUS_GALLERY} />
          </div>
        </div>
      </section>
    </div>
  );
}
