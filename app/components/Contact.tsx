'use client'

import { useEffect, useRef, useState } from 'react'
import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react'
import { useLanguage } from './LanguageProvider'

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  const contactInfo = [
    {
      icon: Mail,
      label: t('contact.labels.email'),
      value: 'elymfite961@gmail.com',
      href: 'mailto:elymfite961@gmail.com',
    },
    {
      icon: Phone,
      label: t('contact.labels.phone'),
      value: '+250 785 446 472',
      href: 'https://wa.me/250785446472?text=Hi%20ELYSEPHANE%2C%20I%20visited%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project%20with%20you.',
    },
    {
        icon: MapPin,
        label: t('contact.labels.location'),
        value: t('contact.location_value'),
        href: 'https://www.google.com/maps/search/?api=1&query=Rwanda',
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
    <section id="contact" ref={sectionRef} className="section">
      <div className="wrap">
        {/* Section Header */}
        <div className={`sec-head reveal ${isVisible ? 'in' : ''}`}>
          <span className="ref">REF: CONTACT-08 · SHEET 09 / 09</span>
          <h2 className="sec-title">
            {t('contact.title')} <span className="accent">{t('contact.title_highlight')}</span>
          </h2>
          <p className="sec-sub">{t('footer.connect_desc')}</p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {contactInfo.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('mailto:') ? '_self' : '_blank'}
              rel="noopener noreferrer"
              className={`contact-card panel brk flex flex-col gap-3.5 p-6 transition-[border-color,transform] duration-200 hover:border-copper/40 hover:-translate-y-[3px] reveal ${isVisible ? 'in' : ''}`}
              style={{ ['--d' as any]: `${index * 80}ms` }}
            >
              <span
                aria-hidden="true"
                className="h-11 w-11 rounded-[4px] border border-[var(--line-strong)] grid place-items-center text-copper-2"
              >
                <item.icon className="h-5 w-5" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                {item.label}
              </span>
              <span className="text-[15px] font-medium text-ink break-words -mt-1.5">
                {item.value}
              </span>
            </a>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <a
          href="https://wa.me/250785446472?text=Hi%20ELYSEPHANE%2C%20I%20visited%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project%20with%20you."
          target="_blank"
          rel="noopener noreferrer"
          className={`btn btn-amber mt-[18px] w-full justify-center reveal ${isVisible ? 'in' : ''}`}
          style={{ ['--d' as any]: '240ms' }}
        >
          <MessageCircle className="h-[18px] w-[18px]" />
          {t('contact.whatsapp')} <span className="arw">→</span>
        </a>
      </div>
    </section>
  )
}
