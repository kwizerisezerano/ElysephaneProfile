'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Zap, Lightbulb, Users, Briefcase } from 'lucide-react'
import { useLanguage } from './LanguageProvider'

const GAUGES = [
  { val: 7, label: 'Years Experience', cy: false },
  { val: 2, label: 'Diplomas', cy: false },
  { val: 4, label: 'Modules Taught', cy: true },
] as const

const CIRC = 289.03
const BUS_NODES = [8, 68, 148, 232, 312, 392].map((cx, i) => ({ cx, delay: `${i * 0.9}s` }))
const BUS_RECTS = [56, 136, 220, 300, 380]

export default function About() {
  const [isVisible, setIsVisible] = useState(false)
  const [counts, setCounts] = useState<number[]>([0, 0, 0])
  const [gCounts, setGCounts] = useState<number[]>([0, 0, 0])
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  const highlights = [
    {
      icon: Zap,
      title: t('about.highlights.backend.title'),
      description: t('about.highlights.backend.description'),
    },
    {
      icon: Lightbulb,
      title: t('about.highlights.problem_solving.title'),
      description: t('about.highlights.problem_solving.description'),
    },
    {
      icon: Users,
      title: t('about.highlights.mentoring.title'),
      description: t('about.highlights.mentoring.description'),
    },
    {
      icon: Briefcase,
      title: t('about.highlights.experience.title'),
      description: t('about.highlights.experience.description'),
    },
  ]

  const stats = [
    { value: t('about.stats.years.value'), label: t('about.stats.years.label') },
    { value: t('about.stats.projects.value'), label: t('about.stats.projects.label') },
    { value: t('about.stats.taught.value'), label: t('about.stats.taught.label') },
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

  // Count-up for the stats wall, driven by the section reveal.
  useEffect(() => {
    if (!isVisible) return
    const targets = [
      parseInt(t('about.stats.years.value'), 10) || 0,
      parseInt(t('about.stats.projects.value'), 10) || 0,
      parseInt(t('about.stats.taught.value'), 10) || 0,
    ]
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setCounts(targets)
      return
    }
    const duration = 1400
    let raf = 0
    let start = 0
    const step = (ts: number) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setCounts(targets.map((target) => Math.round(eased * target)))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible])

  // Gauge count-up, same reveal trigger
  useEffect(() => {
    if (!isVisible) return
    const target = GAUGES.map((g) => g.val)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setGCounts(target)
      return
    }
    const duration = 1400
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setGCounts(target.map((v) => Math.round(v * eased)))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [isVisible])

  return (
    <section id="about" ref={sectionRef} className="section">
      <div className="wrap">
        {/* Section Header */}
        <div className={`sec-head reveal ${isVisible ? 'in' : ''}`}>
          <span className="ref">REF: ABOUT-01 · SHEET 02 / 09</span>
          <h2 className="sec-title">
            {t('about.title')} <span className="accent">{t('about.title_highlight')}</span>
          </h2>
        </div>

        {/* Copy + portrait */}
        <div className="grid grid-cols-1 items-start gap-9 min-[980px]:grid-cols-[1.15fr_.85fr] min-[980px]:gap-[clamp(30px,5vw,64px)]">
          <div className={`reveal max-w-[640px] ${isVisible ? 'in' : ''}`}>
            <p className="mb-5 text-[clamp(14.5px,1.5vw,16.5px)] text-muted">
              {t('about.subtitle')}
            </p>
            <p className="mb-5 text-[clamp(14.5px,1.5vw,16.5px)] text-muted">
              {t('about.description1')
                .split('star-delta')
                .map((part, i, arr) => (
                  <React.Fragment key={i}>
                    {part}
                    {i < arr.length - 1 && (
                      <span className="text-copper-2 font-medium">star-delta</span>
                    )}
                  </React.Fragment>
                ))}
            </p>
            <p className="text-[clamp(14.5px,1.5vw,16.5px)] text-muted">
              {t('about.description2')
                .split('TIA Portal')
                .map((part, i, arr) => (
                  <React.Fragment key={i}>
                    {part}
                    {i < arr.length - 1 && (
                      <span className="text-copper-2 font-medium">TIA Portal</span>
                    )}
                  </React.Fragment>
                ))}
            </p>
          </div>

          {/* Instrument cluster */}
          <div
            className={`panel brk reveal px-[18px] pt-[18px] pb-5 ${isVisible ? 'in' : ''}`}
            style={{ ['--d' as any]: '120ms' }}
            role="img"
            aria-label="Instrument panel showing key career facts and a live power-bus trace"
          >
            <div className="mb-4 flex items-center justify-between border-b border-[var(--line)] pb-[14px] font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <span className="flex items-center gap-2 text-ink">
                <span
                  aria-hidden="true"
                  className="h-[7px] w-[7px] rounded-full bg-electric"
                  style={{ boxShadow: '0 0 9px rgb(var(--c-electric))' }}
                />
                PWR / SIGNAL BUS — CH 02
              </span>
              <span>230 V AC · 50 HZ</span>
            </div>

            <div className="grid grid-cols-3 gap-3 max-[640px]:gap-[6px]">
              {GAUGES.map((g, i) => (
                <div key={g.label} className="text-center">
                  <svg
                    className={`gauge${g.cy ? ' cy' : ''}${isVisible ? ' in' : ''}`}
                    viewBox="0 0 120 120"
                    style={{
                      '--circ': CIRC,
                      '--off': (CIRC * (1 - Math.min(100, g.val * 20) / 100)).toFixed(2),
                    } as React.CSSProperties}
                  >
                    <circle className="g-track" cx="60" cy="60" r="46" />
                    <circle className="g-val" cx="60" cy="60" r="46" />
                  </svg>
                  <div className="-mt-[6px] font-display text-[20px] font-semibold tracking-[0.02em] text-ink">
                    {gCounts[i]}
                  </div>
                  <div className="mt-[5px] font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                    {g.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-[18px] border-t border-[var(--line)] pt-4">
              <svg viewBox="0 0 480 78" aria-hidden="true" className="block h-16 w-full overflow-visible">
                <path className="bus-base" d="M8 40 H472" />
                <path className="bus-trace" d="M8 40 H472" />
                <g stroke="rgba(53,208,224,.35)" strokeWidth="1.4" fill="none">
                  <path d="M68 40 V58 M148 40 V58 M232 40 V58 M312 40 V58 M392 40 V58" />
                </g>
                <g fill="none" stroke="var(--line-strong)" strokeWidth="1.3">
                  {BUS_RECTS.map((x) => (
                    <rect key={x} x={x} y="58" width="24" height="12" rx="1" />
                  ))}
                </g>
                {BUS_NODES.map((n) => (
                  <circle
                    key={n.cx}
                    className="bus-node hot"
                    cx={n.cx}
                    cy="40"
                    r="5"
                    style={{ animationDelay: n.delay }}
                  />
                ))}
                <circle className="bus-node" cx="472" cy="40" r="5" />
              </svg>
            </div>

            <div className="mt-2 grid grid-cols-3 gap-[10px] border-t border-[var(--line)] pt-[14px] max-[640px]:gap-[6px]">
              <div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">Voltage</div>
                <div className="mt-[3px] font-display text-[18px] font-semibold text-ink">
                  230 <small className="font-mono text-[10px] font-normal text-muted">V AC</small>
                </div>
              </div>
              <div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">Frequency</div>
                <div className="mt-[3px] font-display text-[18px] font-semibold text-ink">
                  50.0 <small className="font-mono text-[10px] font-normal text-muted">Hz</small>
                </div>
              </div>
              <div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">Status</div>
                <div className="mt-[3px] font-display text-[18px] font-semibold text-ok">NOMINAL</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats wall */}
        <div
          className={`reveal mt-[clamp(40px,5vw,64px)] grid grid-cols-3 gap-px overflow-hidden rounded-[5px] border border-[var(--line)] max-[640px]:grid-cols-1 ${isVisible ? 'in' : ''}`}
          style={{ background: 'var(--line)' }}
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="relative px-[clamp(16px,2.4vw,28px)] py-[clamp(22px,3vw,36px)]"
              style={{
                background: 'linear-gradient(180deg, rgb(var(--c-panel)), rgb(var(--c-panel2)))',
              }}
            >
              <div
                className="absolute left-0 top-0 h-0.5 w-full opacity-50"
                style={{ background: 'linear-gradient(90deg, rgb(var(--c-copper)), transparent)' }}
              />
              <div className="font-display font-bold leading-[0.9] text-ink text-[clamp(40px,6vw,72px)]">
                {counts[index]}
                <span className="text-copper-2">{stat.value.replace(/[0-9]/g, '')}</span>
              </div>
              <div className="mt-3.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Highlights */}
        <div className="mt-4 grid grid-cols-1 gap-4 min-[640px]:grid-cols-2 min-[980px]:grid-cols-4">
          {highlights.map((item, index) => (
            <article
              key={item.title}
              className={`panel brk reveal p-5 ${isVisible ? 'in' : ''}`}
              style={{ ['--d' as any]: `${index * 90}ms` }}
            >
              <div className="mb-4 grid h-[38px] w-[38px] place-items-center rounded-[4px] border border-[var(--line-strong)] text-copper-2">
                <item.icon className="h-[19px] w-[19px]" />
              </div>
              <h3 className="mb-2 text-[15.5px] tracking-[0.03em]">{item.title}</h3>
              <p className="text-[13px] leading-[1.55] text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
