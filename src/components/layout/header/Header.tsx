'use client'

import { FiHome } from 'react-icons/fi'
import { Mascot } from './Mascot'
import { SoundToggle } from './SoundToggle'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { Container } from '@/components/layout/Container'
import { ParisClock } from './ParisClock'
import { getDictionary, getLocalizedPath } from '@/lib/i18n'
import { HeaderLanguageSwitcher } from './HeaderLanguageSwitcher'
import { HeaderThemeToggle } from './HeaderThemeToggle'

export function Header() {
  const pathname = usePathname()
  const locale = pathname.startsWith('/fr') ? 'fr' : pathname.startsWith('/de') ? 'de' : 'en'
  const home = getLocalizedPath('/', locale)
  const { nav } = getDictionary(locale)

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return (
    <header id="top">
      <a href="#main" className="sr-only focus:not-sr-only">{nav.skip}</a>
      <Container className="flex h-17 items-center justify-between sm:h-21">
        <div className="flex items-center gap-1 min-[410px]:gap-2.5">
          <Mascot locale={locale} />
          {pathname === home
            ? <ParisClock className="hidden min-[730px]:inline-flex" />
            : <Link href={home} aria-label={nav.back_home} className="text-action justify-center max-[730px]:size-7">
                <FiHome /><span className="hidden min-[730px]:inline">{nav.home}</span>
              </Link>}
        </div>
        <div className="flex items-center gap-1.5 sm:gap-3">
          <nav className="flex items-center gap-2 text-foreground min-[355px]:gap-3 sm:gap-5 max-xs:[&>a]:text-xs">
            <Link className="text-action max-[410px]:hidden" href={home + '#projects'}>{nav.projects}</Link>
            <Link className="text-action" href={getLocalizedPath('/lab', locale)}
              aria-current={pathname.endsWith('/lab') ? 'page' : undefined}>{nav.lab}</Link>
            <Link
              className="text-action"
              href={getLocalizedPath('/posts', locale)}
              aria-current={pathname.endsWith('/posts') ? 'page' : undefined}
            >
              {nav.posts}
            </Link>
            <Link className="text-action hidden sm:inline-flex" href={home + '#contact'}>{nav.contact}</Link>
          </nav>
          <span aria-hidden className="mx-1 hidden h-4 w-px bg-border min-[355px]:block" />
          <HeaderLanguageSwitcher locale={locale} />
          <div className="flex items-center">
            <SoundToggle label={nav.sound} />
            <HeaderThemeToggle aria-label={nav.theme_toggle} />
          </div>
        </div>
      </Container>
    </header>
  )
}
