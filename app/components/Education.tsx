'use client'

import { useEffect, useRef, useState } from 'react'
import { useLanguage } from './LanguageProvider'

export default function Education() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  const studies = [
    {
      title: t('experience.items.ukigali.title'),
      company: t('experience.items.ukigali.company'),
      location: t('experience.items.ukigali.location'),
      period: t('experience.items.ukigali.period'),
      description: t('experience.items.ukigali.description'),
      skills: [t('experience.skill_tags.it_systems'), t('experience.skill_tags.programming'), t('experience.skill_tags.golang'), t('experience.skill_tags.redis')],
    },
    {
      title: t('experience.items.tumba.title'),
      company: t('experience.items.tumba.company'),
      location: t('experience.items.tumba.location'),
      period: t('experience.items.tumba.period'),
      description: t('experience.items.tumba.description'),
      skills: [t('experience.skill_tags.software_engineering'), t('experience.skill_tags.database_systems'), t('experience.skill_tags.network_security'), t('experience.skill_tags.postgresql')],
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
    <section id="education" ref={sectionRef} className="section">
      <div className="wrap">
        {/* Section Header */}
        <div className={`sec-head reveal ${isVisible ? 'in' : ''}`}>
          <span className="ref">REF: EDU-06 · SHEET 07 / 09</span>
          <h2 className="sec-title">
            {t('education.title')} <span className="accent">{t('education.title_highlight')}</span>
          </h2>
          <p className="sec-sub">{t('education.subtitle')}</p>
        </div>

        {/* Education entries */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px]">
          {studies.map((exp, index) => {
            const meta = [exp.location, exp.period].filter(Boolean).join(' · ')
            return (
              <article
                key={index}
                className={`edu panel brk p-[26px] reveal ${isVisible ? 'in' : ''}`}
                style={{ ['--d' as any]: `${index * 120}ms` }}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-copper-2">
                  {t('experience.types.study')}
                </span>
                <h3 className="font-display text-[clamp(17px,2.2vw,21px)] mt-3.5 mb-2 tracking-[0.02em]">
                  {exp.title}
                </h3>
                <div className="font-mono text-[12px] text-electric tracking-[0.04em]">{exp.company}</div>
                {meta && (
                  <div className="font-mono text-[11px] text-muted mt-1.5 tracking-[0.04em]">{meta}</div>
                )}
                <p className="text-muted text-[14px] mt-3.5">{exp.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-[10px] uppercase tracking-[0.05em] text-muted border border-[var(--line)] px-[9px] py-1 rounded-[30px]"
                    >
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
