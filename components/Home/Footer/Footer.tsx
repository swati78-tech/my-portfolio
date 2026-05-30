'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { contactInfo, socialLinks } from '@/data'

const Footer = () => {
  const [showTop, setShowTop] = useState(false)
  const year = new Date().getFullYear()

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 200)
    }
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="text-lg font-semibold text-slate-900 dark:text-slate-100">&lt;Dev/&gt;</div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Building modern web experiences</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-6">
              {contactInfo.map((c) => {
                const Icon = c.icon
                return (
                  <a key={c.label} href={c.href} className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 hover:underline">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="hidden sm:inline truncate max-w-[10rem]">{c.value}</span>
                  </a>
                )
              })}
            </div>
            <div className="flex items-center gap-2">
              {socialLinks.map((s) => {
                const Icon = s.icon
                return (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center h-8 w-8 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-900">
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-100 dark:border-slate-800 pt-4 text-center">
          <p className="text-xs text-slate-500 dark:text-slate-400">© {year} Swati Tawar — Designed & built with care</p>
        </div>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-900 shadow-lg shadow-slate-200 transition-opacity duration-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:shadow-black/20 ${showTop ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
      </footer>
  )
}

export default Footer