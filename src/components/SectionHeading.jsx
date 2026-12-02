export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {eyebrow && (
        <p
          className={`text-[11px] uppercase tracking-[0.22em] font-semibold mb-3 ${
            dark ? 'text-[#C6A46A]' : 'text-[#183D66]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.15] font-medium ${
          dark ? 'text-white' : 'text-[#101D35]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed ${
            dark ? 'text-white/75' : 'text-[#555E6B]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
