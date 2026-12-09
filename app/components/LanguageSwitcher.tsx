'use client'

import { useLanguage } from './LanguageProvider'
import { useState, useRef, useEffect } from 'react'

const languages = [
  { code: 'en', name: 'English', country: 'us' },
  { code: 'fr', name: 'Français', country: 'fr' },
  { code: 'sw', name: 'Kiswahili', country: 'tz' },
  { code: 'es', name: 'Español', country: 'es' },
  { code: 'hi', name: 'हिन्दी', country: 'in' },
] as const

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const currentLang = languages.find((l) => l.code === locale) || languages[0]

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-[4px] border border-[var(--line)] bg-panel px-2.5 py-2 text-muted transition-colors duration-200 hover:text-ink hover:border-[var(--line-strong)]"
        aria-label="Select Language"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <img
          src={`https://flagcdn.com/w40/${currentLang.country}.png`}
          alt=""
          className="w-5 h-3.5 object-cover rounded-sm shadow-sm"
        />
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink">{currentLang.code}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 z-[60] mt-2 w-48 overflow-hidden rounded-[5px] border border-[var(--line)] bg-panel shadow-2xl">
          <div className="py-1">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  setLocale(lang.code)
                  setIsOpen(false)
                }}
                className={`flex items-center gap-3 w-full px-4 py-2 text-[13px] transition-colors duration-200 ${
                  locale === lang.code
                    ? 'text-copper-2'
                    : 'text-muted hover:text-ink hover:bg-ink/5'
                }`}
              >
                <img
                  src={`https://flagcdn.com/w40/${lang.country}.png`}
                  alt=""
                  className="w-5 h-3.5 object-cover rounded-sm shadow-sm"
                />
                <span className="flex-1 text-left">{lang.name}</span>
                {locale === lang.code && (
                  <span className="w-1.5 h-1.5 rounded-full bg-copper-2" aria-hidden="true" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
