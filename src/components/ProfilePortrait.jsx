import { motion, useReducedMotion } from 'motion/react';
import { Camera } from 'lucide-react';

/**
 * Reusable portrait component with architectural framing.
 * Supports arbitrary aspect ratios and drop-in image replacement via `src`.
 */
export default function ProfilePortrait({
  src,
  alt = 'Portrait of Lova Mahesh Siriki',
  aspectRatio = '4 / 5',
  caption = 'Lova Mahesh Siriki · CSE (Data Science)',
  initials = 'LMS',
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
      animate={shouldReduceMotion ? false : { opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`relative w-full ${className}`}
    >
      {/* Subtle architectural offset backdrop */}
      <div
        className="absolute -inset-3 rounded-[1.6rem] border border-[#8AB8FF]/15 bg-gradient-to-br from-[#3985F6]/10 via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Corner registration marks */}
      <div
        className="absolute -top-1.5 -left-1.5 h-4 w-4 border-t-2 border-l-2 border-[#3985F6] rounded-tl-sm pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-1.5 -right-1.5 h-4 w-4 border-b-2 border-r-2 border-[#8AB8FF] rounded-br-sm pointer-events-none"
        aria-hidden="true"
      />

      {/* Main frame */}
      <div
        style={{ aspectRatio }}
        className="group relative w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0B1020] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.7)]"
      >
        {src ? (
          <>
            <img
              src={src}
              alt={alt}
              className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B1020]/90 via-[#0B1020]/35 to-transparent"
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-5 py-4">
              <p className="truncate text-xs font-medium text-[#F5F6F8]/95">
                {caption}
              </p>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3985F6]" />
            </div>
          </>
        ) : (
          <div
            role="img"
            aria-label={`${alt} — portrait placeholder`}
            className="relative flex h-full w-full flex-col justify-between p-6 sm:p-7 bg-[radial-gradient(circle_at_30%_22%,rgba(57,133,246,0.22),transparent_58%),radial-gradient(circle_at_80%_80%,rgba(138,184,255,0.12),transparent_50%),linear-gradient(160deg,#111a2e_0%,#0b1020_100%)]"
          >
            {/* Fine geometric grid overlay */}
            <div
              className="absolute inset-0 bg-architectural-grid opacity-70 pointer-events-none"
              aria-hidden="true"
            />

            {/* Subtle scanning line accent */}
            {!shouldReduceMotion && (
              <div
                className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-[#3985F6]/10 to-transparent animate-scan-drift pointer-events-none"
                aria-hidden="true"
              />
            )}

            {/* Top frame metadata */}
            <div className="relative z-10 flex items-center justify-between text-xs text-[#929EAF]">
              <span className="font-mono-label inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3985F6] animate-subtle-pulse" />
                Portrait Frame
              </span>
              <span className="font-mono-label text-[#8AB8FF]/80">4:5</span>
            </div>

            {/* Centerpiece architectural monogram & silhouette ring */}
            <div className="relative z-10 my-auto flex flex-col items-center justify-center py-6">
              <div className="relative flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center">
                {/* Outer calibrated ring */}
                <div className="absolute inset-0 rounded-full border border-dashed border-[#8AB8FF]/30" />
                <div className="absolute inset-2.5 rounded-full border border-[#3985F6]/35 bg-[#0B1020]/70 backdrop-blur-sm" />
                {/* Crosshair ticks */}
                <span className="absolute -top-2 h-3 w-px bg-[#8AB8FF]/50" />
                <span className="absolute -bottom-2 h-3 w-px bg-[#8AB8FF]/50" />
                <span className="absolute -left-2 h-px w-3 bg-[#8AB8FF]/50" />
                <span className="absolute -right-2 h-px w-3 bg-[#8AB8FF]/50" />

                <span className="relative font-display text-3xl sm:text-4xl font-semibold tracking-[-0.04em] text-[#F5F6F8]">
                  {initials}
                </span>
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-[#929EAF] backdrop-blur-sm">
                <Camera className="h-3.5 w-3.5 text-[#8AB8FF]" aria-hidden="true" />
                <span>Profile photograph slot</span>
              </div>
            </div>

            {/* Bottom caption bar */}
            <div className="relative z-10 border-t border-white/10 pt-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-[#F5F6F8]">
                  {caption}
                </p>
                <p className="truncate font-mono-label text-[11px] text-[#929EAF]">
                  MVGR · Expected 2027
                </p>
              </div>
              <span className="shrink-0 rounded-md border border-[#3985F6]/30 bg-[#3985F6]/10 px-2 py-0.5 font-mono-label text-[10px] text-[#8AB8FF]">
                Ready
              </span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
