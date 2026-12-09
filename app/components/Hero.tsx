'use client'

import { Mail, MessageCircle, Zap } from 'lucide-react'
import { useLanguage } from './LanguageProvider'

const META = [
  { k: 'Location', v: 'Rwanda' },
  { k: 'Diploma', v: 'Mechatronics Tech.' },
] as const

const SOCIALS = [
  { icon: Mail, href: 'mailto:elymfite961@gmail.com', label: 'Email' },
  {
    icon: MessageCircle,
    href: 'https://wa.me/250785446472?text=Hi%20ELYSEPHANE%2C%20I%20visited%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project%20with%20you.',
    label: 'WhatsApp',
  },
] as const

export default function Hero() {
  const { t } = useLanguage()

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
                style={{ WebkitTextStroke: '1.4px rgb(var(--c-ink) / 0.55)' } as React.CSSProperties}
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

          {/* RIGHT — portrait panel */}
          <div className="instrument panel brk reveal in min-w-0 overflow-hidden">
            <div className="flex items-center justify-between border-b border-[var(--line)] px-[18px] py-[14px] font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <span className="flex items-center gap-2 text-ink">
                <span
                  aria-hidden="true"
                  className="h-[7px] w-[7px] rounded-full bg-electric"
                  style={{ boxShadow: '0 0 9px rgb(var(--c-electric))' }}
                />
                OPERATOR FILE — CH 01
              </span>
              <span>230 V AC · 50 HZ</span>
            </div>
            <div className="relative">
              {/* voltage watermark */}
              <Zap
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-4 z-[1] h-16 w-16 text-electric/25"
                fill="currentColor"
                strokeWidth={1}
              />
              {/* circuit corner traces */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-40"
                viewBox="0 0 400 500"
                fill="none"
              >
                <g stroke="rgb(var(--c-electric))" strokeWidth="1.2" opacity="0.5">
                  <path d="M0 60 H70 L95 85 H150" />
                  <path d="M400 90 H330 L305 115 H250" />
                  <path d="M0 440 H80 L105 415 H170" />
                  <path d="M400 460 H320 L295 435 H230" />
                </g>
                <g fill="rgb(var(--c-hazard))">
                  <circle cx="150" cy="85" r="3.5" />
                  <circle cx="250" cy="115" r="3.5" />
                  <circle cx="170" cy="415" r="3.5" />
                  <circle cx="230" cy="435" r="3.5" />
                </g>
              </svg>
              <img
                src="/profile.png"
                alt="Portrait of MFITIMANA ELYSEPHANE, Electrical and Mechatronics Technician"
                className="block aspect-[4/5] w-full object-cover object-[50%_24%]"
                style={{ filter: 'grayscale(.35) contrast(1.06) brightness(.92)' }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg,rgba(10,15,24,0) 40%,rgba(10,15,24,.82)),linear-gradient(0deg,rgba(53,208,224,.14),transparent 44%)',
                }}
              />
              <span className="absolute bottom-3 left-3 z-[2] rounded-[3px] border border-[var(--line)] bg-[rgba(9,13,21,.72)] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink">
                MFITIMANA · ELYSEPHANE
              </span>
              <span className="absolute bottom-3 right-3 z-[2] flex items-center gap-1.5 rounded-[3px] border border-copper/50 bg-[rgba(9,13,21,.72)] px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-copper-2">
                <Zap className="h-3 w-3" fill="currentColor" strokeWidth={0} />
                230V
              </span>
            </div>
            <div className="grid grid-cols-3 gap-[10px] border-t border-[var(--line)] px-[18px] py-[14px] max-[640px]:gap-[6px]">
              <div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">Field</div>
                <div className="mt-[3px] font-display text-[18px] font-semibold text-ink">7 yrs</div>
              </div>
              <div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">Diplomas</div>
                <div className="mt-[3px] font-display text-[18px] font-semibold text-ink">2</div>
              </div>
              <div>
                <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">Modules</div>
                <div className="mt-[3px] font-display text-[18px] font-semibold text-ink">4</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
