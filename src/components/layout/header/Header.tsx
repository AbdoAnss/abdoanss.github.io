'use client'

import { usePathname } from 'next/navigation'
import { getDictionary, getLocalizedPath } from '@/lib/i18n'
import Link from 'next/link'
import { Container } from '@/components/layout/Container'
import { Logo } from '@/components/logos/Logo'
import { HeaderLanguageSwitcher } from './HeaderLanguageSwitcher'
import { HeaderThemeToggle } from './HeaderThemeToggle'
import type { HTMLAttributes } from 'react'

export function Header(props: HTMLAttributes<HTMLElement>) {
  const path = usePathname()
  const locale = path.startsWith('/fr') ? 'fr' : path.startsWith('/de') ? 'de' : 'en'
  const dict = getDictionary(locale)
  const home = getLocalizedPath('/', locale)
  return (
    <header className="border-b" {...props}>
      <Container className="max-w-[1104px] flex h-18 items-center justify-between" variant="fluid">
        <Link
          href={home}
          className="group inline-flex items-center gap-2 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm py-1"
          aria-label="Home"
        >
          <Logo className="size-5 shrink-0 text-primary transition-transform group-hover:scale-105" />
          <span className="hidden min-[380px]:inline font-heading text-lg font-bold tracking-wider text-foreground">
            AA
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-3">
          <nav>
            <ul className="flex items-center gap-1">
              {[
                [home + '#projects', dict.nav.projects],
                [home + '#experience', dict.experience.title],
                [getLocalizedPath('/posts', locale), dict.nav.posts],
              ].map(([href, label], index) => (
                <li key={href} className={index === 1 ? 'hidden sm:block' : ''}>
                  <Link
                    href={href}
                    className="px-1.5 sm:px-3 text-sm font-medium hover:text-primary transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <HeaderLanguageSwitcher />
          <HeaderThemeToggle />
        </div>
      </Container>
    </header>
  )
}
