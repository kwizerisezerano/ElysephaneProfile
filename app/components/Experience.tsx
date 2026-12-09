'use client'

import { useEffect, useRef, useState } from 'react'
import { useLanguage } from './LanguageProvider'

export default function Experience() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  const experiences = [
    // Work Experience
    {
      type: 'work',
      title: t('experience.items.electrical_technician.title'),
      company: t('experience.items.electrical_technician.company'),
      location: t('experience.items.electrical_technician.location'),
      period: t('experience.items.electrical_technician.period'),
      description: t('experience.items.electrical_technician.description'),
      skills: [
        t('experience.skill_tags.golang'),
        t('experience.skill_tags.microservices'),
        t('experience.skill_tags.rest_api'),
        t('experience.skill_tags.krakend'),
        t('experience.skill_tags.api_gateway'),
        t('experience.skill_tags.docker'),
        t('experience.skill_tags.postgresql'),
        t('experience.skill_tags.redis'),
      ],
    },

    // Teaching Experience
    {
      type: 'education',
      title: t('experience.items.muhura_teach.title'),
      company: t('experience.items.muhura_teach.company'),
      location: t('experience.items.muhura_teach.location'),
      period: t('experience.items.muhura_teach.period'),
      description: t('experience.items.muhura_teach.description'),
      skills: [t('experience.skill_tags.teaching'), t('experience.skill_tags.code_teaching'), t('experience.skill_tags.software_engineering'), t('experience.skill_tags.postgresql'), t('experience.skill_tags.programming_basics')],
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="section">
      <div className="wrap">
        {/* Section Header */}
        <div className={`sec-head reveal ${isVisible ? 'in' : ''}`}>
          <span className="ref">REF: EXP-05 · SHEET 06 / 09</span>
          <h2 className="sec-title">{t('experience.title')}</h2>
          <p className="sec-sub">{t('experience.subtitle')}</p>
        </div>

        {/* Timeline */}
        <div className="relative pl-[26px] sm:pl-[38px]">
          {/* copper vertical rail */}
          <div
            aria-hidden="true"
            className="absolute left-[8px] top-[6px] bottom-[6px] w-[2px] bg-[linear-gradient(180deg,rgb(var(--c-copper)),rgba(217,130,43,0.15))]"
          />

          {experiences.map((exp, index) => {
            const org = [exp.company, exp.location].filter(Boolean).join(' · ')
            return (
              <article
                key={index}
                className={`xp relative pb-[clamp(34px,4vw,52px)] last:pb-0 reveal ${isVisible ? 'in' : ''}`}
                style={{ ['--d' as any]: `${index * 120}ms` }}
              >
                {/* node dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[37px] top-[5px] h-4 w-4 rounded-full bg-base border-2 border-copper shadow-[0_0_14px_rgba(217,130,43,0.6)]"
                />

                {/* head */}
                <div className="flex flex-wrap items-center gap-3 mb-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-copper-2 border border-copper/35 px-[9px] py-[5px] rounded-[3px]">
                    {exp.type === 'work' ? t('experience.types.work') : t('experience.types.teaching')}
                  </span>
                  <h3 className="font-display text-[clamp(18px,2.4vw,24px)] tracking-[0.02em]">
                    {exp.title}
                  </h3>
                  {exp.period && (
                    <span className="font-mono text-[11px] tracking-[0.06em] text-electric">
                      {exp.period}
                    </span>
                  )}
                </div>

                {/* org / location */}
                {org && (
                  <div className="font-mono text-[12px] text-muted tracking-[0.04em] mt-[7px]">
                    {org}
                  </div>
                )}

                {/* description */}
                <p className="text-muted text-[14.5px] mt-3 max-w-[820px]">{exp.description}</p>

                {/* skills */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.skills.map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
