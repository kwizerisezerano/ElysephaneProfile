'use client'

import { useEffect, useRef, useState } from 'react'
import { useLanguage } from './LanguageProvider'

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  const skillCategories = [
    {
      name: t('skills.categories.backend'),
      skills: [
        { name: t('skills.skill_names.domestic_installation'), level: 90 },
        { name: t('skills.skill_names.industrial_installation'), level: 88 },
        { name: t('skills.skill_names.power_protection'), level: 85 },
        { name: t('skills.skill_names.electrical_drawing'), level: 82 },
      ],
    },
    {
      name: t('skills.categories.microservices'),
      skills: [
        { name: t('skills.skill_names.star_delta'), level: 88 },
        { name: t('skills.skill_names.direct_online'), level: 90 },
        { name: t('skills.skill_names.forward_reverse'), level: 85 },
        { name: t('skills.skill_names.generators'), level: 85 },
        { name: t('skills.skill_names.transformers'), level: 82 },
      ],
    },
    {
      name: t('skills.categories.databases'),
      skills: [
        { name: t('skills.skill_names.plc'), level: 80 },
        { name: t('skills.skill_names.pneumatic'), level: 82 },
        { name: t('skills.skill_names.hydraulic'), level: 80 },
      ],
    },
    {
      name: t('skills.categories.devops'),
      skills: [
        { name: t('skills.skill_names.fluidsim'), level: 80 },
        { name: t('skills.skill_names.matlab'), level: 75 },
        { name: t('skills.skill_names.solidworks'), level: 78 },
      ],
    },
    {
      name: t('skills.categories.mobile'),
      skills: [
        { name: t('skills.skill_names.winding'), level: 80 },
        { name: t('skills.skill_names.troubleshooting'), level: 85 },
        { name: t('skills.skill_names.system_analysis'), level: 82 },
      ],
    },
  ]

  const jobTitles = t('skills.job_titles') as unknown as string[]

  const topSkillsList = t('skills.top_skills_list') as unknown as string[]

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
    <section id="skills" ref={sectionRef} className="section">
      <div className="wrap">
        {/* Section Header */}
        <div className={`sec-head reveal ${isVisible ? 'in' : ''}`}>
          <span className="ref">REF: SKILLS-02 · SHEET 03 / 09</span>
          <h2 className="sec-title">
            {t('skills.title')} <span className="accent">{t('skills.title_highlight')}</span>
          </h2>
          <p className="sec-sub">{t('skills.subtitle')}</p>
        </div>

        {/* Job titles */}
        <div
          className={`reveal mb-[clamp(32px,4vw,48px)] flex flex-wrap gap-[9px] ${isVisible ? 'in' : ''}`}
        >
          {jobTitles.map((title) => (
            <span key={title} className="chip">
              <span className="tick" aria-hidden="true" />
              {title}
            </span>
          ))}
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 gap-4 min-[640px]:grid-cols-2 min-[980px]:grid-cols-6">
          {skillCategories.map((category, index) => {
            const isCyan = index >= 3
            const span = index >= 3 ? 'min-[980px]:col-span-3' : 'min-[980px]:col-span-2'
            return (
              <article
                key={category.name}
                className={`skill-card panel brk reveal px-[22px] pt-6 pb-[26px] ${span} ${isVisible ? 'in' : ''}`}
                style={{ ['--d' as any]: `${(index % 3) * 80}ms` }}
              >
                <h3 className="mb-[18px] flex items-center gap-[10px] border-b border-[var(--line)] pb-[14px] text-[14px] tracking-[0.05em] text-ink">
                  <span className="font-mono text-[10px] tracking-[0.1em] text-copper-2">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {category.name}
                </h3>
                {category.skills.map((skill) => (
                  <div key={skill.name} className="mb-4 last:mb-0">
                    <div className="mb-2 flex items-baseline justify-between gap-[10px]">
                      <span className="text-[13px] font-medium text-ink">{skill.name}</span>
                      <span
                        className={`font-mono text-[12px] tracking-[0.04em] ${
                          isCyan ? 'text-electric' : 'text-copper-2'
                        }`}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div className="meter-track">
                      <div
                        className={`meter-fill ${isCyan ? 'cy' : ''}`}
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          transitionDelay: `${index * 80 + 200}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </article>
            )
          })}
        </div>

        {/* Top skills */}
        <div
          className={`topskills reveal mt-[clamp(36px,4.5vw,52px)] border-t border-[var(--line)] pt-[clamp(28px,3.5vw,40px)] ${isVisible ? 'in' : ''}`}
        >
          <div className="mb-[18px] font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
            {t('skills.top_skills')}
          </div>
          <div className="flex flex-wrap gap-[10px]">
            {topSkillsList.map((skill) => (
              <span key={skill} className="chip">
                <span className="tick" aria-hidden="true" />
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
