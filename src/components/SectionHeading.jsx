export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  surface = 'dark',
  align = 'left',
  className = '',
}) {
  const isLight = surface === 'light';

  return (
    <div
      className={`flex flex-col ${align === 'center' ? 'items-center text-center' : 'items-start text-left'} ${className}`}
    >
      <div className="mb-4 inline-flex items-center gap-3">
        {index && (
          <span
            className={`font-mono-label text-xs font-medium tracking-wider px-2.5 py-1 rounded-full border ${
              isLight
                ? 'border-[#0B1020]/12 bg-[#0B1020]/[0.04] text-[#3985F6]'
                : 'border-[#8AB8FF]/20 bg-[#3985F6]/10 text-[#8AB8FF]'
            }`}
          >
            {index}
          </span>
        )}
        {eyebrow && (
          <span
            className={`text-sm font-medium tracking-wide ${
              isLight ? 'text-[#475569]' : 'text-[#929EAF]'
            }`}
          >
            {eyebrow}
          </span>
        )}
      </div>

      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.12] max-w-3xl ${
          isLight ? 'text-[#0B1020]' : 'text-[#F5F6F8]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-[1.65] max-w-2xl ${
            isLight ? 'text-[#475569]' : 'text-[#929EAF]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
