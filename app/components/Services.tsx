'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Home,
  Factory,
  Gauge,
  Cpu,
  Droplets,
  Wrench,
  PlugZap,
  Shield,
  DraftingCompass,
  Cog,
  GraduationCap,
  Activity,
} from 'lucide-react'
import { useLanguage } from './LanguageProvider'

export default function Services() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  const services = [
    { icon: Home, title: t('services.list.android.title'), description: t('services.list.android.description') },
    { icon: Factory, title: t('services.list.application.title'), description: t('services.list.application.description') },
    { icon: Gauge, title: t('services.list.web_design.title'), description: t('services.list.web_design.description') },
    { icon: Cpu, title: t('services.list.web_dev.title'), description: t('services.list.web_dev.description') },
    { icon: Droplets, title: t('services.list.ux.title'), description: t('services.list.ux.description') },
    { icon: Wrench, title: t('services.list.testing.title'), description: t('services.list.testing.description') },
    { icon: PlugZap, title: t('services.list.mobile.title'), description: t('services.list.mobile.description') },
    { icon: Shield, title: t('services.list.security.title'), description: t('services.list.security.description') },
    { icon: DraftingCompass, title: t('services.list.database.title'), description: t('services.list.database.description') },
    { icon: Cog, title: t('services.list.microservices.title'), description: t('services.list.microservices.description') },
    { icon: Cog, title: t('services.list.api_gateway.title'), description: t('services.list.api_gateway.description') },
    { icon: Shield, title: t('services.list.email.title'), description: t('services.list.email.description') },
    { icon: Wrench, title: t('services.list.sms.title'), description: t('services.list.sms.description') },
    { icon: GraduationCap, title: t('services.list.payment.title'), description: t('services.list.payment.description') },
    { icon: Activity, title: t('services.list.ai.title'), description: t('services.list.ai.description') },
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
    <section id="services" ref={sectionRef} className="section">
      <div className="wrap">
        {/* Section Header */}
        <div className={`sec-head reveal ${isVisible ? 'in' : ''}`}>
          <span className="ref">REF: SVC-03 · SHEET 04 / 09</span>
          <h2 className="sec-title">
            {t('services.title')} <span className="accent">{t('services.title_highlight')}</span>
          </h2>
          <p className="sec-sub">{t('services.subtitle')}</p>
        </div>

        {/* Services ledger */}
        <div className="grid grid-cols-1 gap-4 min-[640px]:grid-cols-2">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`svc panel brk reveal flex items-start gap-4 px-[22px] py-5 ${isVisible ? 'in' : ''}`}
              style={{ ['--d' as any]: `${(index % 2) * 70}ms` }}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-copper/35 bg-copper/10 text-copper-2">
                <service.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="mb-1 flex items-baseline gap-3">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-electric">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-[15px] tracking-[0.03em] text-ink">
                    {service.title}
                  </h3>
                </div>
                <p className="text-[13px] leading-relaxed text-muted">{service.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className={`reveal mt-[clamp(32px,4vw,48px)] text-center ${isVisible ? 'in' : ''}`}>
          <a href="#contact" className="btn btn-amber" onClick={(e) => {
            e.preventDefault()
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
          }}>
            {t('services.cta')} <span className="arw">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
