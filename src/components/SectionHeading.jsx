export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
}) {
  const alignClass =
    align === 'center'
      ? 'text-center mx-auto'
      : 'text-center lg:text-left mx-auto lg:mx-0';

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {eyebrow && (
        <p
          className={`text-xs sm:text-[13px] uppercase tracking-[0.2em] font-semibold mb-3 ${
            dark ? 'text-[#C6A46A]' : 'text-[#183D66]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] font-medium ${
          dark ? 'text-white' : 'text-[#101D35]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            dark ? 'text-white/80' : 'text-[#555E6B]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
