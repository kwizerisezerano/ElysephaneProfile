'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useLanguage } from './LanguageProvider'

interface Project {
  id: number
  title: string
  description: string
  longDescription: string
  image: string
  tags: string[]
  link: string
  featured: boolean
}

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  const projects: Project[] = [
    {
      id: 1,
      title: t('projects.items.adepr_church.title'),
      description: t('projects.items.adepr_church.description'),
      longDescription: t('projects.items.adepr_church.longDescription'),
      image: '/videos/one.mp4',
      tags: ['Domestic', 'Church', 'Electrical Installation'],
      link: '#',
      featured: true
    },
    {
      id: 2,
      title: t('projects.items.kanzenze_housing.title'),
      description: t('projects.items.kanzenze_housing.description'),
      longDescription: t('projects.items.kanzenze_housing.longDescription'),
      image: '/videos/two.mp4',
      tags: ['Housing', 'Kanzenze', 'Bugesera'],
      link: '#',
      featured: true
    },
    {
      id: 3,
      title: t('projects.items.gihundwe_lighting.title'),
      description: t('projects.items.gihundwe_lighting.description'),
      longDescription: t('projects.items.gihundwe_lighting.longDescription'),
      image: '/videos/three.mp4',
      tags: ['Lighting', 'Power Sockets', 'Gihundwe Church'],
      link: '#',
      featured: true
    },
    {
      id: 4,
      title: t('projects.items.kinazi_motor.title'),
      description: t('projects.items.kinazi_motor.description'),
      longDescription: t('projects.items.kinazi_motor.longDescription'),
      image: '/videos/two.jpeg',
      tags: ['Motor Rewinding', 'Conveyor Belt', 'Kinazi'],
      link: '#',
      featured: true
    },
    {
      id: 6,
      title: t('projects.items.traffic_lights.title'),
      description: t('projects.items.traffic_lights.description'),
      longDescription: t('projects.items.traffic_lights.longDescription'),
      image: '/videos/four.mp4',
      tags: ['Traffic Lights', 'Training', 'Installation'],
      link: '#',
      featured: true
    },
    {
      id: 7,
      title: t('projects.items.server_robot.title'),
      description: t('projects.items.server_robot.description'),
      longDescription: t('projects.items.server_robot.longDescription'),
      image: '/videos/five.mp4',
      tags: ['Robotics', 'Restaurant', 'Final Year Project'],
      link: '#',
      featured: true
    },
    {
      id: 8,
      title: t('projects.items.piping_junction.title'),
      description: t('projects.items.piping_junction.description'),
      longDescription: t('projects.items.piping_junction.longDescription'),
      image: '/videos/six.mp4',
      tags: ['Piping', 'Junction Boxes', 'Electrical Installation'],
      link: '#',
      featured: true
    },
    {
      id: 9,
      title: t('projects.items.pump_maintenance.title'),
      description: t('projects.items.pump_maintenance.description'),
      longDescription: t('projects.items.pump_maintenance.longDescription'),
      image: '/videos/seven.mp4',
      tags: ['Pump Maintenance', 'Electrical', 'Repair'],
      link: '#',
      featured: true
    }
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
    <section id="projects" ref={sectionRef} className="section">
      <div className="wrap">
        {/* Section Header */}
        <div className={`sec-head reveal ${isVisible ? 'in' : ''}`}>
          <span className="ref">REF: PRJ-06 · SHEET 07 / 09</span>
          <h2 className="sec-title">
            {t('navigation.projects')} <span className="accent">{t('projects.featured_badge')}</span>
          </h2>
          <p className="sec-sub">{t('services.subtitle')}</p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-5 min-[760px]:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className={`proj panel brk reveal flex flex-col overflow-hidden ${isVisible ? 'in' : ''}`}
              style={{ ['--d' as any]: `${(index % 2) * 90}ms` }}
            >
              {/* Media */}
              <div className="relative border-b border-[var(--line)] bg-[rgb(var(--c-panel2))]">
                <span className="absolute left-3 top-3 z-10 font-mono text-[10px] uppercase tracking-[0.16em] text-electric bg-[rgb(var(--c-bg)/0.75)] border border-[var(--line-strong)] px-2 py-1 rounded-[3px]">
                  PRJ-{String(index + 1).padStart(2, '0')}
                </span>
                {/\.(mp4|webm|mov)$/i.test(project.image) ? (
                  <video
                    src={project.image}
                    controls
                    preload="metadata"
                    className="block h-auto max-h-[280px] w-full object-contain"
                  />
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="block h-auto max-h-[280px] w-full object-contain"
                    onError={(e) => {
                      const target = e.currentTarget
                      target.style.display = 'none'
                      const fallback = target.parentElement?.querySelector('.image-fallback')
                      if (fallback) fallback.classList.remove('hidden')
                    }}
                  />
                )}
                {/* Fallback */}
                <div className="image-fallback hidden absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-6xl font-bold text-[rgb(var(--c-muted))]">
                    {project.title.charAt(0)}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-[22px]">
                <h3 className="font-display text-[clamp(17px,2vw,21px)] tracking-[0.02em] text-ink">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-copper-2">
                  {project.description}
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                  {project.longDescription}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="chip">
                      <span className="tick" aria-hidden="true" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className={`reveal mt-[clamp(32px,4vw,48px)] text-center ${isVisible ? 'in' : ''}`}>
          <Link href="/contact" className="btn btn-amber">
            {t('projects.cta_discuss')} <span className="arw">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
