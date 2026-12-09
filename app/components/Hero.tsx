'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Mail, MessageCircle } from 'lucide-react'
import { useLanguage } from './LanguageProvider'

const CIRC = 289.03

const GAUGES = [
  { pct: 92, label: 'Installation', cy: false },
  { pct: 88, label: 'Motor Control', cy: false },
  { pct: 85, label: 'Automation', cy: true },
] as const

const META = [
  { k: 'Location', v: 'Rwanda' },
  { k: 'Diploma', v: 'Mechatronics Tech.' },
  { k: 'Availability', v: 'Open to projects' },
] as const

const SOCIALS = [
  { icon: Mail, href: 'mailto:elymfite961@gmail.com', label: 'Email' },
  {
    icon: MessageCircle,
    href: 'https://wa.me/250785446472?text=Hi%20ELYSEPHANE%2C%20I%20visited%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project%20with%20you.',
    label: 'WhatsApp',
  },
] as const

const BUS_NODES = [8, 68, 148, 232, 312, 392].map((cx, i) => ({ cx, delay: `${i * 0.9}s` }))
const BUS_RECTS = [56, 136, 220, 300, 380]

export default function Hero() {
  const { t } = useLanguage()
  const clusterRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [counts, setCounts] = useState<number[]>([0, 0, 0])

  useEffect(() => {
    const el = clusterRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!inView) return
    const target = GAUGES.map((g) => g.pct)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCounts(target)
      return
    }
    const duration = 1400
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setCounts(target.map((v) => Math.round(v * eased)))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView])

  const scrollTo = (id: string) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-[clamp(120px,16vw,180px)] pb-[clamp(60px,8vw,110px)]"
    >
      <div className="wrap">
        <div className="grid grid-cols-1 items-center gap-11 min-[980px]:grid-cols-[1.05fr_.95fr] min-[980px]:gap-[clamp(30px,5vw,66px)]">
          {/* LEFT — identity */}
          <div className="reveal in min-w-0">
            <span className="ref">REF: HERO-00 · SHEET 01 / 09</span>
            <h1 className="mt-[22px] font-display font-bold uppercase leading-[0.92] tracking-[-0.005em] text-[clamp(44px,7.6vw,88px)] max-[640px]:text-[clamp(38px,12vw,58px)]">
              <span className="text-ink">{t('hero.greeting')}</span>
              <span
                className="block text-transparent"
                style={{ WebkitTextStroke: '1.4px rgba(238,243,251,.55)' } as CSSProperties}
              >
                {t('hero.surname')}
              </span>
            </h1>
            <p className="mt-[22px] font-mono uppercase tracking-[0.16em] text-copper-2 text-[clamp(12px,1.5vw,14px)]">
              {t('hero.badge')}
            </p>
            <p className="mt-4 max-w-[560px] text-muted text-[clamp(14.5px,1.55vw,16.5px)]">
              {t('hero.description')}
            </p>

            <div className="mt-8 flex flex-wrap gap-[13px]">
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('#about')
                }}
                className="btn btn-amber"
              >
                {t('hero.cta')} <span className="arw">→</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('#contact')
                }}
                className="btn btn-outline"
              >
                {t('navigation.contact')} <span className="arw">→</span>
              </a>
            </div>

            <div className="mt-[38px] flex flex-wrap gap-x-[30px] gap-y-[14px] border-t border-[var(--line)] pt-6">
              {META.map((m) => (
                <div key={m.k}>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{m.k}</span>
                  <div className="mt-1 font-display text-[17px] font-semibold tracking-[0.02em] text-ink">
                    {m.v}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('mailto:') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-[var(--line-strong)] text-muted transition-colors duration-200 hover:border-copper-2 hover:text-copper-2"
                >
                  <s.icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT — instrument cluster */}
          <div
            ref={clusterRef}
            className="instrument panel brk reveal in min-w-0 px-[18px] pt-[18px] pb-5"
            style={{ '--d': '120ms' } as CSSProperties}
            role="img"
            aria-label="Instrument panel showing core competency gauges and a live power-bus trace"
          >
            <div className="mb-4 flex items-center justify-between border-b border-[var(--line)] pb-[14px] font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <span className="flex items-center gap-2 text-ink">
                <span
                  aria-hidden="true"
                  className="h-[7px] w-[7px] rounded-full bg-electric"
                  style={{ boxShadow: '0 0 9px rgb(var(--c-electric))' }}
                />
                PWR / SIGNAL BUS — CH 01
              </span>
              <span>PRI · 50 HZ</span>
            </div>

            <div className="grid grid-cols-3 gap-3 max-[640px]:gap-[6px]">
              {GAUGES.map((g, i) => (
                <div key={g.label} className="text-center">
                  <svg
                    className={`gauge${g.cy ? ' cy' : ''}${inView ? ' in' : ''}`}
                    viewBox="0 0 120 120"
                    style={{
                      '--circ': CIRC,
                      '--off': (CIRC * (1 - g.pct / 100)).toFixed(2),
                    } as CSSProperties}
                  >
                    <circle className="g-track" cx="60" cy="60" r="46" />
                    <circle className="g-val" cx="60" cy="60" r="46" />
                  </svg>
                  <div className="-mt-[6px] font-display text-[20px] font-semibold tracking-[0.02em] text-ink">
                    {counts[i]}
                    <small className={`text-[13px] ${g.cy ? 'text-electric' : 'text-copper-2'}`}>%</small>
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
      </div>
    </section>
  )
}
