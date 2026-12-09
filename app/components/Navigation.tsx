'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Zap, Sun, Moon } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { useLanguage } from './LanguageProvider'
import LanguageSwitcher from './LanguageSwitcher'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { name: 'navigation.home', href: '/' },
  { name: 'navigation.about', href: '/about' },
  { name: 'navigation.skills', href: '/skills' },
  { name: 'navigation.services', href: '/services' },
  { name: 'navigation.projects', href: '/projects' },
  { name: 'navigation.experience', href: '/experience' },
  { name: 'navigation.education', href: '/education' },
  { name: 'navigation.certificates', href: '/certificates' },
  { name: 'navigation.contact', href: '/contact' },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, toggleTheme, mounted } = useTheme()
  const { t } = useLanguage()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const themeIcon =
    mounted && theme !== 'dark' ? (
      <Moon className="w-[18px] h-[18px]" />
    ) : (
      <Sun className="w-[18px] h-[18px]" />
    )

  return (
    <>
      {/* Hazard bar */}
      <div className="hazard" aria-hidden="true" />

      <nav
        className={`fixed top-[3px] left-0 right-0 z-50 border-b border-[var(--line)] backdrop-blur-[14px] backdrop-saturate-150 transition-all duration-300 ${
          scrolled ? 'bg-base/85 py-1.5' : 'bg-base/70 py-2.5'
        }`}
      >
        <div className="wrap">
          <div className="flex items-center gap-4">
            {/* Brand */}
            <Link
              href="/"
              className="flex items-center gap-[11px] shrink-0"
              aria-label={`${t('navigation.home_name')} — home`}
            >
              <span
                className="grid place-items-center w-[30px] h-[30px] flex-none rounded-[3px] border border-copper text-copper-2 bg-[linear-gradient(180deg,rgb(var(--c-copper)/0.16),transparent)]"
                aria-hidden="true"
              >
                <Zap className="w-4 h-4" />
              </span>
              <span className="hidden sm:block font-display font-semibold text-[14.5px] uppercase tracking-[0.14em] leading-none text-ink whitespace-nowrap">
                {t('navigation.home_name')}
              </span>
            </Link>

            {/* Centered desktop navigation */}
            <div className="hidden nav:flex flex-1 min-w-0 justify-center px-4">
              {/* Scrollable links (fits any language length) */}
              <div className="flex items-center gap-px min-w-0 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                {navItems
                  .filter((item) => item.name !== 'navigation.contact')
                  .map((item) => {
                    const active = pathname === item.href
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`group relative shrink-0 whitespace-nowrap rounded-[3px] px-[11px] py-[9px] font-mono text-[11.5px] uppercase tracking-[0.06em] transition-colors duration-200 ${
                          active ? 'text-ink' : 'text-muted hover:text-ink'
                        }`}
                      >
                        {t(item.name)}
                        <span
                          aria-hidden="true"
                          className={`absolute left-[11px] right-[11px] bottom-1 h-[1.5px] origin-left bg-copper transition-transform duration-300 ${
                            active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                        />
                      </Link>
                    )
                  })}
              </div>
            </div>

            {/* Pinned desktop controls */}
            <div className="hidden nav:flex items-center gap-2 lg:gap-3 shrink-0">
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="btn btn-amber shrink-0 !px-4 !py-2 !text-[11px]"
              >
                {t('navigation.contact')}
                <span className="arw" aria-hidden="true">
                  →
                </span>
              </Link>

              <span
                className="flex items-center gap-[7px] whitespace-nowrap rounded-[30px] border border-[var(--line)] px-[10px] py-[6px] font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
                aria-label="Availability status: online"
              >
                <span className="w-[7px] h-[7px] rounded-full bg-ok animate-pulse" aria-hidden="true" />
                ONLINE
              </span>

              <span className="h-6 w-px bg-[var(--line)] shrink-0" aria-hidden="true" />

              <div className="shrink-0">
                <LanguageSwitcher />
              </div>

              <button
                onClick={toggleTheme}
                className="grid place-items-center w-[38px] h-[38px] shrink-0 rounded-[4px] border border-[var(--line)] bg-panel text-muted transition-colors duration-200 hover:text-ink hover:border-[var(--line-strong)]"
                aria-label="Toggle theme"
              >
                {themeIcon}
              </button>
            </div>

            {/* Mobile controls */}
            <div className="nav:hidden flex items-center gap-2 ml-auto">
              <LanguageSwitcher />
              <button
                onClick={toggleTheme}
                className="grid place-items-center w-[38px] h-[38px] shrink-0 rounded-[4px] border border-[var(--line)] bg-panel text-muted transition-colors duration-200 hover:text-ink hover:border-[var(--line-strong)]"
                aria-label="Toggle theme"
              >
                {themeIcon}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="grid place-items-center w-[38px] h-[38px] shrink-0 rounded-[4px] border border-[var(--line)] text-ink transition-colors duration-200 hover:border-[var(--line-strong)]"
                aria-label="Toggle menu"
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {isOpen && (
            <div className="nav:hidden mt-3 overflow-hidden rounded-[5px] border border-[var(--line)] bg-panel/95 shadow-2xl backdrop-blur-xl">
              <div className="flex flex-col">
                {navItems.map((item) => {
                  const active = pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`font-mono text-[12.5px] uppercase tracking-[0.08em] px-[18px] py-3 border-b border-[var(--line)] transition-colors duration-200 ${
                        item.name === 'navigation.contact'
                          ? 'text-copper-2'
                          : active
                            ? 'text-copper-2'
                            : 'text-muted hover:text-ink'
                      }`}
                    >
                      {t(item.name)}
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  )
}
