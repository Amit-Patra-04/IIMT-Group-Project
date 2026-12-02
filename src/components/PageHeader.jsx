import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({ eyebrow, title, subtitle, breadcrumb }) {
  return (
    <section className="bg-[#101D35] text-white py-16 sm:py-24 border-b border-[#C6A46A]/30 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/60 mb-6">
            <Link to="/" className="hover:text-[#C6A46A] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#C6A46A] font-medium">{breadcrumb}</span>
          </nav>
        )}

        {eyebrow && (
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#C6A46A] font-semibold mb-3">
            {eyebrow}
          </p>
        )}
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.1] font-medium text-white max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
