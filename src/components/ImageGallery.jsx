import { useState } from 'react';
import { X, Expand } from 'lucide-react';

export default function ImageGallery({ items }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const categories = ['All', ...Array.from(new Set(items.map((i) => i.category)))];
  const filtered =
    selectedCategory === 'All'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-colors border ${
              selectedCategory === cat
                ? 'bg-[#101D35] text-white border-[#101D35]'
                : 'bg-white text-[#252A32] border-[#101D35]/15 hover:border-[#183D66]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Balanced Responsive Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item, index) => {
          const spanClass =
            selectedCategory === 'All' && index === 0
              ? 'sm:col-span-2 lg:col-span-2 aspect-[16/10]'
              : selectedCategory === 'All' && index === 7
                ? 'sm:col-span-2 lg:col-span-1 aspect-[16/10] lg:aspect-[4/3]'
                : 'aspect-[4/3]';

          return (
            <button
              key={`${item.src}-${item.title}`}
              type="button"
              onClick={() => setLightboxItem(item)}
              className={`group text-left relative overflow-hidden bg-[#101D35] img-zoom-wrap ${spanClass}`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101D35]/90 via-[#101D35]/25 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />
              <div className="absolute top-3 right-3 h-9 w-9 bg-white/15 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" />
              </div>
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-[#C6A46A] font-semibold">
                  {item.category}
                </p>
                <h3 className="font-serif text-lg sm:text-xl text-white mt-0.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 mt-1 line-clamp-2">{item.caption}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-[95] bg-[#101D35]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="max-w-4xl w-full bg-[#101D35] border border-white/15 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#C6A46A]">
                  {lightboxItem.category}
                </p>
                <h4 className="font-serif text-xl text-white">{lightboxItem.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="p-1.5 text-white/75 hover:text-white"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[72vh]">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.title}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <p className="px-5 py-3.5 text-sm text-white/85">{lightboxItem.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
