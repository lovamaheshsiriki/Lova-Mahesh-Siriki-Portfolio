import {
  Award,
  Building2,
  Calendar,
  Clock,
  GraduationCap,
  Layers,
} from 'lucide-react';
import AnimatedSection from '../AnimatedSection';
import SectionHeading from '../SectionHeading';
import { aboutData } from '../../data/about';

export default function EducationSection() {
  const { education } = aboutData;

  return (
    <section
      id="education"
      className="relative bg-[#101827] text-[#F5F6F8] border-b border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Typographic Anchor */}
          <AnimatedSection className="lg:col-span-5">
            <SectionHeading
              index={education.index}
              eyebrow={education.eyebrow}
              title={education.title}
              surface="dark"
            />

            <div className="mt-10 flex items-end gap-5 border-t border-white/10 pt-8">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#3985F6]/35 bg-[#3985F6]/10 text-[#8AB8FF]">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono-label text-xs text-[#929EAF]">
                  Expected Graduation
                </p>
                <p className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.04em] leading-none text-white mt-1">
                  {education.expectedGraduation}
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Right Vertical Education Timeline */}
          <div className="lg:col-span-7 relative">
            {/* Vertical Timeline Spine */}
            <div
              className="absolute left-[15px] sm:left-[19px] top-4 bottom-4 w-px bg-white/15"
              aria-hidden="true"
            />

            <div className="space-y-8">
              {education.items.map((item, idx) => {
                const Icon = item.isCurrent ? GraduationCap : Award;

                return (
                  <AnimatedSection
                    key={item.id}
                    delay={idx * 0.1}
                    className="relative pl-11 sm:pl-14"
                  >
                    {/* Timeline Node */}
                    <div
                      className={`absolute left-0 top-6 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 transition-colors ${
                        item.isCurrent
                          ? 'border-[#3985F6] bg-[#0B1020] text-[#8AB8FF] shadow-[0_0_20px_rgba(57,133,246,0.45)]'
                          : 'border-white/20 bg-[#0B1020] text-[#929EAF]'
                      }`}
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4" />
                    </div>

                    {/* Qualification Card */}
                    <article
                      className={`group rounded-2xl border p-6 sm:p-8 transition-all duration-300 ${
                        item.isCurrent
                          ? 'border-[#3985F6]/35 bg-[radial-gradient(circle_at_90%_10%,rgba(57,133,246,0.14),transparent_55%),#0B1020] hover:border-[#8AB8FF]/55'
                          : 'border-white/10 bg-[#0B1020] hover:border-white/25'
                      }`}
                    >
                      {/* Top Metadata Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <span className="font-mono-label text-xs text-[#8AB8FF]">
                          {item.number} · {item.level}
                        </span>

                        {item.status && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3985F6]/40 bg-[#3985F6]/15 px-3 py-1 text-xs font-medium text-[#8AB8FF]">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-[#3985F6]"
                              aria-hidden="true"
                            />
                            <span>{item.status}</span>
                          </span>
                        )}

                        {item.result && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                            <Award className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Result: {item.result}</span>
                          </span>
                        )}
                      </div>

                      {/* Degree Title */}
                      <h3 className="mt-4 font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white group-hover:text-[#8AB8FF] transition-colors">
                        {item.degree}
                      </h3>

                      {/* Institution */}
                      <div className="mt-3 flex items-center gap-2 text-sm sm:text-[15px] font-medium text-[#F5F6F8]/85">
                        <Building2
                          className="h-4 w-4 shrink-0 text-[#3985F6]"
                          aria-hidden="true"
                        />
                        <span>{item.institution}</span>
                      </div>

                      {/* Qualification Specific Details */}
                      <dl className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {item.specialization && (
                          <div className="flex items-start gap-2.5">
                            <Layers
                              className="h-4 w-4 shrink-0 mt-0.5 text-[#8AB8FF]"
                              aria-hidden="true"
                            />
                            <div>
                              <dt className="font-mono-label text-[11px] text-[#929EAF]">
                                Specialization
                              </dt>
                              <dd className="mt-0.5 text-sm font-medium text-white">
                                {item.specialization}
                              </dd>
                            </div>
                          </div>
                        )}

                        {item.expectedGraduation && (
                          <div className="flex items-start gap-2.5">
                            <Calendar
                              className="h-4 w-4 shrink-0 mt-0.5 text-[#8AB8FF]"
                              aria-hidden="true"
                            />
                            <div>
                              <dt className="font-mono-label text-[11px] text-[#929EAF]">
                                Expected Graduation
                              </dt>
                              <dd className="mt-0.5 text-sm font-medium text-white">
                                {item.expectedGraduation}
                              </dd>
                            </div>
                          </div>
                        )}

                        {item.duration && (
                          <div className="flex items-start gap-2.5">
                            <Clock
                              className="h-4 w-4 shrink-0 mt-0.5 text-[#8AB8FF]"
                              aria-hidden="true"
                            />
                            <div>
                              <dt className="font-mono-label text-[11px] text-[#929EAF]">
                                Duration
                              </dt>
                              <dd className="mt-0.5 text-sm font-medium text-white">
                                {item.duration}
                              </dd>
                            </div>
                          </div>
                        )}

                        {item.result && (
                          <div className="flex items-start gap-2.5">
                            <Award
                              className="h-4 w-4 shrink-0 mt-0.5 text-emerald-300"
                              aria-hidden="true"
                            />
                            <div>
                              <dt className="font-mono-label text-[11px] text-[#929EAF]">
                                Result
                              </dt>
                              <dd className="mt-0.5 text-sm font-medium text-white">
                                {item.result}
                              </dd>
                            </div>
                          </div>
                        )}
                      </dl>
                    </article>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
