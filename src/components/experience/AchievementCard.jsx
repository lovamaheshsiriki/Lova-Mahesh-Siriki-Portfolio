import { Award, CheckCircle2, Code2, Cpu, Trophy } from 'lucide-react';
import AnimatedSection from '../AnimatedSection';

export default function AchievementCard({
  achievement,
  className = '',
  delay = 0,
}) {
  const isFirstPrize = achievement.isFeaturedHighlight;

  return (
    <AnimatedSection
      delay={delay}
      className={`relative overflow-hidden rounded-3xl border transition-all duration-300 ${
        isFirstPrize
          ? 'border-amber-400/35 bg-[radial-gradient(circle_at_90%_15%,rgba(251,191,36,0.12),transparent_50%),linear-gradient(155deg,#131e36_0%,#0b1020_100%)] p-7 sm:p-10'
          : 'border-white/10 bg-[#0B1020] p-6 sm:p-8 hover:border-[#8AB8FF]/35'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="font-mono-label text-xs px-2.5 py-1 rounded-full border border-white/12 bg-white/[0.04] text-[#8AB8FF]">
            Achievement {achievement.number}
          </span>
          <span className="font-mono-label text-xs text-[#929EAF]">
            {achievement.category}
          </span>
        </div>

        {isFirstPrize ? (
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-3.5 py-1.5 text-xs font-semibold text-amber-200">
            <Trophy className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            <span>{achievement.highlight}</span>
          </span>
        ) : (
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#8AB8FF]">
            {achievement.number === '02' ? (
              <Cpu className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Code2 className="h-4 w-4" aria-hidden="true" />
            )}
          </span>
        )}
      </div>

      <h3
        className={`mt-6 font-display font-semibold tracking-[-0.025em] text-white ${
          achievement.number === '01'
            ? 'text-2xl sm:text-3xl'
            : 'text-xl sm:text-2xl'
        }`}
      >
        {achievement.title}
      </h3>

      <div className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#8AB8FF]">
        <Award className="h-4 w-4 shrink-0 text-[#3985F6]" aria-hidden="true" />
        <span>Project: {achievement.project}</span>
      </div>

      <p className="mt-4 text-sm sm:text-base leading-[1.75] text-[#929EAF]">
        {achievement.description}
      </p>

      {achievement.highlights?.length > 0 && (
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#101827]/80 p-5">
          <p className="font-mono-label text-[11px] text-[#8AB8FF] mb-3">
            Key Highlights
          </p>
          <ul className="space-y-2.5">
            {achievement.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs sm:text-sm leading-[1.6] text-[#F5F6F8]/90"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 mt-0.5 text-[#3985F6]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </AnimatedSection>
  );
}
