'use client'

import React from 'react'
import { Heart, Mail, ArrowUp, MessageCircle } from 'lucide-react'
import { useLanguage } from './LanguageProvider'
import Link from 'next/link'

const currentYear = new Date().getFullYear()

export default function Footer() {
  const { t } = useLanguage()

  const footerLinks = [
    { name: t('navigation.home'), href: '/' },
    { name: t('navigation.about'), href: '/about' },
    { name: t('navigation.experience'), href: '/experience' },
    { name: t('navigation.education'), href: '/education' },
    { name: t('navigation.projects'), href: '/projects' },
    { name: t('navigation.certificates'), href: '/certificates' },
    { name: t('navigation.contact'), href: '/contact' },
  ]

  const socialLinks = [
    { icon: Mail, href: 'mailto:elymfite961@gmail.com', label: 'Email' },
    { icon: MessageCircle, href: 'https://wa.me/250785446472?text=Hi%20ELYSEPHANE%2C%20I%20visited%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project%20with%20you.', label: 'WhatsApp' },
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      id="footer"
      className="border-t border-[var(--line)] bg-base-2/60 pt-[clamp(44px,6vw,72px)] pb-[30px] mt-[clamp(20px,4vw,40px)]"
    >
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr_1.2fr] gap-[clamp(28px,4vw,54px)]">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-block font-display font-semibold text-[15px] uppercase tracking-[0.14em] leading-none text-ink"
            >
              {t('hero.greeting')}
            </Link>
            <span className="block text-copper-2 text-[11px] uppercase tracking-[0.24em] mt-0.5">
              {t('hero.surname')}
            </span>
            <p className="text-muted text-[13.5px] mt-4 max-w-[340px]">
              {t('footer.description')}
            </p>
            {/* Social Links */}
            <div className="flex gap-[10px] mt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto:') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="grid place-items-center w-[38px] h-[38px] rounded-[4px] border border-[var(--line-strong)] text-muted transition-all duration-200 hover:text-copper-2 hover:border-copper hover:bg-copper/[0.08]"
                >
                  <social.icon className="w-[17px] h-[17px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-muted mb-[18px]">
              {t('footer.quick_links')}
            </h4>
            <ul className="flex flex-col">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="block text-[13.5px] text-ink py-1.5 transition-colors duration-200 hover:text-copper-2"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-muted mb-[18px]">
              {t('footer.connect')}
            </h4>
            <p className="text-[13.5px] text-muted">
              {t('footer.connect_desc')}
            </p>
            <Link href="/contact" className="btn btn-amber mt-4 !px-5 !py-3 !text-[11.5px]">
              {t('footer.get_in_touch')}
              <span className="arw" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-wrap justify-between items-center gap-[14px] mt-[clamp(34px,4vw,52px)] pt-6 border-t border-[var(--line)]">
          <p className="flex flex-wrap items-center gap-1 font-mono text-[11px] tracking-[0.06em] text-muted">
            {t('footer.copyright').replace('{year}', currentYear.toString()).split('Heart').map((part, i, arr) => (
              <React.Fragment key={i}>
                {part}
                {i < arr.length - 1 && <Heart className="w-4 h-4 text-copper-2 fill-current" />}
              </React.Fragment>
            ))}
          </p>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted border border-[var(--line)] rounded-[3px] px-[12px] py-2 transition-all duration-200 hover:text-copper-2 hover:border-copper"
          >
            {t('footer.back_to_top')}
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
