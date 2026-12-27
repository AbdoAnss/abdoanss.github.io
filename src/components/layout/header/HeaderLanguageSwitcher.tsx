'use client'

import { Menu } from '@base-ui/react/menu'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiCheck, FiChevronDown, FiGlobe } from 'react-icons/fi'
import { getDictionary, getLocalizedPath, locales, type Locale } from '@/lib/i18n'
import { playSound } from '@/lib/sounds'

const labels = { en: 'English', fr: 'Français', de: 'Deutsch' }

export function HeaderLanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const label = getDictionary(locale).nav.language

  return (
    <Menu.Root onOpenChange={(open) => { if (open) playSound() }}>
      <Menu.Trigger aria-label={`${label} · ${labels[locale]}`}
        className="group flex cursor-pointer items-center gap-1 rounded-md py-2 text-xs font-medium text-foreground hover:text-primary sm:text-sm">
        <FiGlobe aria-hidden className="mr-0.5 hidden size-3.5 sm:block" />
        {locale.toUpperCase()}
        <FiChevronDown aria-hidden className="size-3.5 motion-safe:transition-transform group-aria-expanded:rotate-180" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={6} className="z-20">
          <Menu.Popup aria-label={label} className="w-48 origin-top-right rounded-xl border bg-card p-1.5 shadow-lg outline-none motion-safe:transition motion-safe:data-starting-style:scale-95 motion-safe:data-starting-style:opacity-0 motion-safe:data-ending-style:opacity-0">
            {locales.map((code) => {
              // Individual articles are only available in their original language.
              const path = pathname.startsWith('/posts/') && code !== locale ? '/posts' : pathname
              return (
                <Menu.LinkItem key={code} closeOnClick label={labels[code]}
                  render={<Link href={getLocalizedPath(path, code)} />}
                  lang={code} hrefLang={code} aria-current={locale === code ? 'true' : undefined}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground outline-none data-highlighted:bg-muted"
                  onClick={() => {
                    try { localStorage.setItem('preferred_locale', code) } catch {}
                  }}
                >
                  <span className="font-mono text-xs text-muted-foreground" aria-hidden>{code.toUpperCase()}</span>
                  {labels[code]}
                  {locale === code && <FiCheck aria-hidden className="ml-auto text-primary" />}
                </Menu.LinkItem>
              )
            })}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
