import { ArrowUpRight, Calendar } from 'lucide-react';

export default function NewsCard({ notice }) {
  return (
    <article className="bg-white border border-[#101D35]/10 flex flex-col justify-between p-6 transition-all duration-300 hover:border-[#183D66]/40 hover:shadow-lg">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="text-xs uppercase tracking-[0.14em] font-semibold px-2.5 py-1 bg-[#F7F6F2] text-[#183D66] border border-[#101D35]/10">
            {notice.category}
          </span>
          <span className="text-xs sm:text-sm text-[#555E6B] inline-flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#C6A46A]" />
            {notice.date}
          </span>
        </div>

        <h3 className="font-serif text-xl text-[#101D35] leading-snug">
          {notice.title}
        </h3>
        <p className="mt-2.5 text-sm sm:text-[15px] text-[#555E6B] leading-relaxed">{notice.summary}</p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#101D35]/10 flex items-center justify-between gap-3">
        <a
          href={notice.documentUrl}
          target="_blank"
          rel="noreferrer"
          className="editorial-link text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#183D66]"
        >
          <span>View Official Document</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
        {notice.externalPortal && (
          <a
            href={notice.externalPortal}
            target="_blank"
            rel="noreferrer"
            className="text-xs sm:text-sm text-[#C6A46A] font-semibold hover:underline"
          >
            Portal
          </a>
        )}
      </div>
    </article>
  );
}
