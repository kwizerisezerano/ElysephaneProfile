'use client'

import { Award } from 'lucide-react'
import { useLanguage } from './LanguageProvider'

export default function Certificates() {
  const { t } = useLanguage()

  const featured = {
    title: t('certificates.items.ef_set.title'),
    issuer: t('certificates.items.ef_set.issuer'),
    level: t('certificates.items.ef_set.level'),
    description: t('certificates.items.ef_set.description'),
    file: '/certificates/ef-english-proficiency-level-7-intermediate.pdf',
  }

  return (
    <section id="certificates" className="section">
      <div className="wrap">
        {/* Section Header */}
        <div className="sec-head reveal in">
          <span className="ref">REF: CERT-07 · SHEET 08 / 09</span>
          <h2 className="sec-title">{t('certificates.title')}</h2>
          <p className="sec-sub">{t('certificates.subtitle')}</p>
        </div>

        {/* Featured Certificate */}
        <article className="cert panel brk grid grid-cols-1 sm:grid-cols-[auto_1fr_auto] items-center gap-6 p-[clamp(24px,3vw,34px)] reveal in">
          {/* copper wax seal */}
          <div
            aria-hidden="true"
            className="h-16 w-16 flex-none rounded-full border border-[rgba(217,130,43,0.4)] grid place-items-center text-copper-2 bg-[radial-gradient(circle,rgba(217,130,43,0.14),transparent_70%)]"
          >
            <Award className="h-7 w-7" />
          </div>

          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-electric">
              {t('certificates.featured_badge')}
            </span>
            <h3 className="font-display text-[clamp(18px,2.4vw,23px)] mt-2.5 mb-2">
              {featured.title}
            </h3>
            <div className="font-mono text-[12px] text-muted tracking-[0.04em]">
              {featured.issuer} · {featured.level}
            </div>
            <p className="text-muted text-[13.5px] mt-3 max-w-[640px]">{featured.description}</p>
          </div>

          <a
            href={featured.file}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost w-full sm:w-auto justify-center sm:justify-self-end"
          >
            {t('certificates.view')} <span className="arw">→</span>
          </a>
        </article>
      </div>
    </section>
  )
}
