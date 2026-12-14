import { Link } from 'react-router-dom';
import { Megaphone, ArrowUpRight } from 'lucide-react';
import { TICKER_ANNOUNCEMENTS } from '../data/announcements';

export default function AnnouncementBar() {
  const items = [...TICKER_ANNOUNCEMENTS, ...TICKER_ANNOUNCEMENTS];

  return (
    <div
      className="bg-[#101D35] text-[#F7F6F2] border-b border-white/10 text-xs sm:text-[13px] relative z-40"
      role="region"
      aria-label="Institutional Announcements"
    >
      <div className="max-w-[1440px] mx-auto flex items-center">
        <div className="shrink-0 bg-[#183D66] px-3 sm:px-4 py-2 flex items-center gap-2 border-r border-white/10 z-10">
          <Megaphone className="w-4 h-4 text-[#C6A46A]" />
          <span className="font-semibold tracking-[0.14em] uppercase text-xs text-[#C6A46A]">
            Notices
          </span>
        </div>

        <div className="overflow-hidden flex-1 py-2 ticker-wrapper">
          <div className="ticker-track items-center gap-10 pr-10">
            {items.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="flex items-center gap-2.5 whitespace-nowrap">
                <span className="px-2 py-0.5 text-[11px] uppercase tracking-wider bg-white/10 text-[#C6A46A] font-medium">
                  {item.tag}
                </span>
                {item.external ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white/95 hover:text-[#C6A46A] transition-colors inline-flex items-center gap-1"
                  >
                    <span>{item.text}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
                  </a>
                ) : (
                  <Link
                    to={item.link}
                    className="text-white/95 hover:text-[#C6A46A] transition-colors"
                  >
                    {item.text}
                  </Link>
                )}
                <span className="text-white/25 pl-4" aria-hidden="true">
                  /
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
