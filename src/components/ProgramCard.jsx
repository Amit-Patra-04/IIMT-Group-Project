import { Link } from 'react-router-dom';
import { ArrowRight, Users, Clock } from 'lucide-react';

export default function ProgramCard({ program }) {
  return (
    <article className="group bg-white border border-[#101D35]/10 flex flex-col h-full transition-shadow duration-300 hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#101D35] img-zoom-wrap">
        <img
          src={program.image}
          alt={program.name}
          loading="lazy"
          className="w-full h-full object-cover opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101D35]/75 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 bg-[#101D35]/90 text-[#C6A46A] text-xs uppercase tracking-[0.16em] font-semibold px-3 py-1">
          {program.level}
        </span>
        <span className="absolute bottom-3 left-4 text-white/95 text-xs font-medium tracking-wide">
          {program.code}
        </span>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-serif text-xl sm:text-[1.35rem] text-[#101D35] leading-snug group-hover:text-[#183D66] transition-colors">
            {program.name}
          </h3>
          <p className="mt-3 text-sm sm:text-[15px] text-[#555E6B] leading-relaxed">
            {program.shortDescription}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#101D35]/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-xs sm:text-sm text-[#555E6B]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#C6A46A]" />
              {program.duration.split(' ')[0]} Yrs
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#C6A46A]" />
              {program.intake} Seats
            </span>
          </div>

          <Link
            to={`/academics/${program.slug}`}
            className="editorial-link text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#183D66]"
          >
            <span>Learn More</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
