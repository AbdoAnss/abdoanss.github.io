'use client'

import { Menu } from '@base-ui/react/menu'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiCheck } from 'react-icons/fi'
import { getDictionary, getLocalizedPath, locales, type Locale } from '@/lib/i18n'
import { playSound } from '@/lib/sounds'

const languages = {
  en: {
    name: 'English',
    flag: (
      <>
        <path fill="#183977" d="M0 0h18v12H0z" />
        <path stroke="white" strokeWidth="3" d="m0 0 18 12M0 12 18 0" />
        <path stroke="#cc2038" d="m0 0 18 12M0 12 18 0" />
        <path stroke="white" strokeWidth="4" d="M9 0v12M0 6h18" />
        <path stroke="#cc2038" strokeWidth="2" d="M9 0v12M0 6h18" />
      </>
    ),
  },
  fr: {
    name: 'Français',
    flag: (
      <>
        <path fill="#183977" d="M0 0h6v12H0z" />
        <path fill="white" d="M6 0h6v12H6z" />
        <path fill="#ea3041" d="M12 0h6v12h-6z" />
      </>
    ),
  },
  de: {
    name: 'Deutsch',
    flag: (
      <>
        <path fill="#141414" d="M0 0h18v4H0z" />
        <path fill="#de232b" d="M0 4h18v4H0z" />
        <path fill="#ffce00" d="M0 8h18v4H0z" />
      </>
    ),
  },
}

function PixelGlobe() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" shapeRendering="crispEdges" className="size-5">
      <path fill="#223756" className="dark:fill-sky-100" d="M5 0h6v1h2v1h1v1h1v2h1v6h-1v2h-1v1h-1v1h-2v1H5v-1H3v-1H2v-1H1v-2H0V5h1V3h1V2h1V1h2z" />
      <path fill="#4288da" d="M5 1h6v1h2v1h1v2h1v6h-1v2h-1v1h-2v1H5v-1H3v-1H2v-2H1V5h1V3h1V2h2z" />
      <path fill="#70c9fa" d="M5 1h5v2H8v2H6v2H4v3H1V5h1V3h1V2h2z" />
      <path fill="#2957a1" d="M14 6h1v5h-1v2h-1v1h-2v1H5v-1H3v-1h7v-1h2v-2h2z" />
      <path fill="#9ae273" d="M5 1h3v1H7v2H5v1H4v2h1v1H3V7H2V3h1V2h2zm0 7h3v1h2v2H8v2H6v-2H5zm6-6h2v1h1v2h-2v1h-2V4h1z" />
      <path fill="#4db571" d="M5 9h1v1h3v1H8v2H6v-2H5zm7-3h3v4h-1v1h-1V9h-2V7h1z" />
      <path fill="#e6ffcf" d="M3 3h2v1H3z" />
    </svg>
  )
}

export function HeaderLanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const label = getDictionary(locale).nav.language

  return (
    <Menu.Root onOpenChange={(open) => { if (open) playSound() }}>
      <Menu.Trigger
        aria-label={`${label} · ${languages[locale].name}`}
        title={label}
        className="grid size-8 cursor-pointer place-items-center rounded hover:bg-muted active:scale-95 aria-expanded:bg-muted"
      >
        <PixelGlobe />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={6} className="z-20">
          <Menu.Popup
            aria-label={label}
            className="w-41 origin-top-right rounded-xl border bg-background p-1 shadow-lg outline-none motion-safe:transition motion-safe:data-starting-style:scale-95 motion-safe:data-starting-style:opacity-0 motion-safe:data-ending-style:opacity-0"
          >
            {locales.map((code) => {
              const { name, flag } = languages[code]
              const current = locale === code
              // Individual articles are only available in their original language.
              const path = pathname.startsWith('/posts/') && !current ? '/posts' : pathname
              return (
                <Menu.LinkItem
                  key={code}
                  closeOnClick
                  label={name}
                  render={<Link href={getLocalizedPath(path, code)} />}
                  lang={code}
                  hrefLang={code}
                  aria-current={current ? 'true' : undefined}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground outline-none data-highlighted:bg-primary/10"
                  onClick={() => {
                    try { localStorage.setItem('preferred_locale', code) } catch {}
                  }}
                >
                  <svg aria-hidden viewBox="0 0 18 12" className="h-3 w-4.5 overflow-hidden rounded-[2px] ring-1 ring-foreground/10">
                    {flag}
                  </svg>
                  {name}
                  {current && <FiCheck aria-hidden className="ml-auto size-4 text-primary" />}
                </Menu.LinkItem>
              )
            })}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
