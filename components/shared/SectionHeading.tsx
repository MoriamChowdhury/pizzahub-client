type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  className?: string;
};

export default function SectionHeading({
  title,
  subtitle,
  eyebrow,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 flex flex-col items-center text-center ${className}`}>
      {eyebrow && (
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#B66A36]/25 bg-[#B66A36]/10 px-4 py-1.5">
          <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#A52A2A]" />
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9A5528]">
            {eyebrow}
          </p>
          <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#A52A2A]" />
        </div>
      )}

      <h2 className="font-heading max-w-3xl text-balance bg-gradient-to-br from-[#8F4A2A] via-[#783D24] to-[#5A2414] bg-clip-text pb-1 text-3xl font-bold leading-tight tracking-tight text-transparent sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {/* Ornamental divider */}
      <div aria-hidden="true" className="mt-4 flex items-center gap-3">
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#B66A36] sm:w-20" />
        <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-[#B66A36] to-[#A52A2A] ring-4 ring-[#B66A36]/15" />
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#B66A36] sm:w-20" />
      </div>

      {subtitle && (
        <p className="mt-5 max-w-xl text-pretty text-sm leading-7 text-[#78614D] sm:text-base sm:leading-8">
          {subtitle}
        </p>
      )}
    </div>
  );
}