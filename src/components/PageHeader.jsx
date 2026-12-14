import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({ eyebrow, title, subtitle, breadcrumb }) {
  return (
    <section className="bg-[#101D35] text-white py-14 sm:py-20 lg:py-24 border-b border-[#C6A46A]/30 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10 text-center lg:text-left">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm text-white/70 mb-5"
          >
            <Link to="/" className="hover:text-[#C6A46A] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[#C6A46A] font-medium">{breadcrumb}</span>
          </nav>
        )}

        {eyebrow && (
          <p className="text-xs sm:text-[13px] uppercase tracking-[0.2em] text-[#C6A46A] font-semibold mb-3">
            {eyebrow}
          </p>
        )}
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.12] font-medium text-white max-w-4xl mx-auto lg:mx-0">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed mx-auto lg:mx-0">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
