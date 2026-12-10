import {
  Activity,
  Award,
  Box,
  Compass,
  Cpu,
  GraduationCap,
  Leaf,
  Navigation,
  Network,
  Orbit,
  ShieldCheck,
} from 'lucide-react';

const themeMeta = {
  moderation: {
    icon: ShieldCheck,
    tag: 'AI Content Moderation · Cloud Workflow',
  },
  aerodynamics: {
    icon: Box,
    tag: 'Surrogate Modeling · GLB 3D · SUMO',
  },
  career: {
    icon: Compass,
    tag: 'Skill Mapping · Career Alignment',
  },
  vision: {
    icon: Navigation,
    tag: 'Computer Vision · Indoor Navigation',
  },
  network: {
    icon: Network,
    tag: 'Cisco–AICTE Internship · OSI Diagnosis',
  },
  simulation: {
    icon: Orbit,
    tag: 'Interactive Celestial Simulation',
  },
  medical: {
    icon: Activity,
    tag: 'MRI Deep Learning Exploration',
  },
  agriculture: {
    icon: Leaf,
    tag: 'CNN Leaf Disease Classification',
  },
  data: {
    icon: GraduationCap,
    tag: 'Feedforward Neural Network · Data Science',
  },
};

export default function ProjectVisual({
  project,
  surface = 'light',
  tall = false,
}) {
  const isDark = surface === 'dark';
  const meta = themeMeta[project.visualTheme] || {
    icon: Cpu,
    tag: project.category,
  };
  const Icon = meta.icon;

  if (project.image) {
    return (
      <div className={`relative overflow-hidden ${tall ? 'h-full min-h-[280px]' : 'h-48'}`}>
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  // Bespoke aerodynamic visual preview for Project 02
  if (project.visualTheme === 'aerodynamics') {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden p-6 sm:p-8 ${
          tall ? 'h-full min-h-[300px]' : 'h-48'
        } bg-[radial-gradient(circle_at_75%_25%,rgba(57,133,246,0.26),transparent_55%),linear-gradient(155deg,#101827_0%,#0b1020_100%)] text-[#F5F6F8]`}
      >
        <div
          className="absolute inset-0 bg-architectural-grid opacity-65 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="font-mono-label text-xs px-2.5 py-1 rounded-full border border-[#8AB8FF]/30 bg-[#3985F6]/15 text-[#8AB8FF]">
            {project.number} · 3D &amp; ML Surrogate
          </span>
          <span className="font-mono-label text-[11px] text-[#929EAF]">
            GLB 360° · SUMO
          </span>
        </div>

        {/* Schematic aerodynamic airflow & vehicle contour SVG */}
        <div className="relative z-10 my-6 flex items-center justify-center">
          <svg
            viewBox="0 0 360 130"
            className="w-full max-w-[340px] h-auto"
            fill="none"
            aria-hidden="true"
          >
            {/* Airflow streamlines */}
            <path
              d="M12 42 C 95 40, 130 16, 200 18 C 265 20, 305 32, 348 30"
              stroke="#8AB8FF"
              strokeOpacity="0.55"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path
              d="M8 62 C 80 58, 120 30, 195 30 C 260 30, 300 44, 350 44"
              stroke="#3985F6"
              strokeWidth="2"
            />
            <path
              d="M16 84 C 75 82, 108 56, 170 52 C 235 48, 285 60, 345 64"
              stroke="#38BDF8"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            {/* Parametric vehicle silhouette */}
            <path
              d="M58 96 L 76 76 L 128 60 C 158 50, 208 50, 240 64 L 292 74 L 304 96 Z"
              fill="#162033"
              stroke="#8AB8FF"
              strokeWidth="1.75"
            />
            <circle cx="110" cy="96" r="14" fill="#0B1020" stroke="#3985F6" strokeWidth="2" />
            <circle cx="256" cy="96" r="14" fill="#0B1020" stroke="#3985F6" strokeWidth="2" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
          <div className="flex items-center gap-3 font-mono-label text-[11px]">
            <span className="text-[#8AB8FF]">Cd / Cl Prediction</span>
            <span className="text-white/20">·</span>
            <span className="text-[#929EAF]">Color-Coded Feedback</span>
          </div>
          <div className="h-2 w-24 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#3985F6] to-amber-400" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden p-5 sm:p-6 ${
        tall ? 'h-full min-h-[280px] sm:p-8' : 'h-48'
      } ${
        isDark
          ? 'bg-[radial-gradient(circle_at_85%_20%,rgba(57,133,246,0.2),transparent_58%),linear-gradient(155deg,#131c31_0%,#0b1020_100%)] text-[#F5F6F8]'
          : 'bg-[radial-gradient(circle_at_85%_20%,rgba(57,133,246,0.12),transparent_58%),linear-gradient(155deg,#f8fafc_0%,#edf2f9_100%)] text-[#0B1020]'
      }`}
    >
      <div
        className={`absolute inset-0 pointer-events-none ${
          isDark ? 'bg-architectural-grid opacity-60' : 'bg-paper-grid opacity-80'
        }`}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`font-mono-label text-xs font-medium px-2.5 py-1 rounded-full border ${
            isDark
              ? 'border-white/15 bg-[#0B1020]/70 text-[#8AB8FF]'
              : 'border-[#0B1020]/10 bg-white/85 text-[#3985F6]'
          }`}
        >
          {project.number}
        </span>

        {project.visualTheme === 'moderation' ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/15 px-2.5 py-1 text-[11px] font-medium text-amber-200">
            <Award className="h-3 w-3" aria-hidden="true" />
            <span>Sankalp First Prize</span>
          </span>
        ) : (
          <span
            className={`font-mono-label text-[11px] truncate max-w-[65%] ${
              isDark ? 'text-[#929EAF]' : 'text-[#475569]'
            }`}
          >
            {project.status}
          </span>
        )}
      </div>

      <div className="relative z-10 my-auto flex items-center gap-4 py-3">
        <div
          className={`flex shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
            tall ? 'h-14 w-14' : 'h-12 w-12'
          } ${
            isDark
              ? 'border-[#8AB8FF]/30 bg-[#0B1020]/80 text-[#8AB8FF]'
              : 'border-[#3985F6]/25 bg-white text-[#3985F6] shadow-sm'
          }`}
        >
          <Icon className={tall ? 'h-6 w-6' : 'h-5 w-5'} aria-hidden="true" />
        </div>

        <div className="min-w-0">
          <p
            className={`font-mono-label text-[11px] ${
              isDark ? 'text-[#8AB8FF]' : 'text-[#3985F6]'
            }`}
          >
            Focus Domain
          </p>
          <p
            className={`mt-0.5 text-xs sm:text-sm font-medium ${
              isDark ? 'text-[#F5F6F8]' : 'text-[#0B1020]'
            }`}
          >
            {meta.tag}
          </p>
        </div>
      </div>

      <div
        className={`relative z-10 border-t pt-3 flex items-center justify-between text-[11px] font-mono-label ${
          isDark
            ? 'border-white/10 text-[#929EAF]'
            : 'border-[#0B1020]/8 text-[#475569]'
        }`}
      >
        <span className="truncate">{project.category}</span>
      </div>
    </div>
  );
}
