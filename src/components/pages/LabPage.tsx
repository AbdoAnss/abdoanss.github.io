import Image from 'next/image'
import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'
import { Container } from '@/components/layout/Container'
import { PageTitle } from '@/components/layout/PageTitle'
import { CopyLink } from './CopyLink'
import data from '@/data/lab.json'
import { getDictionary, getLocalizedPath, type Locale } from '@/lib/i18n'

interface LabItem {
  title: string
  href: string
  description: string
  fr?: string
  de?: string
  localized?: boolean
  icon?: string
}

const items: LabItem[] = data

export function labMetadata(locale: Locale) {
  const lab = getDictionary(locale).lab
  return {
    title: lab.title,
    description: lab.intro,
    alternates: { canonical: getLocalizedPath('/lab', locale) },
  }
}

export function LabPage({ locale }: { locale: Locale }) {
  const { lab } = getDictionary(locale)
  return (
    <Container lang={locale} className="lab">
      <div className="relative">
        <Image src="/art/lab.webp" alt="" width={1680} height={560} loading="eager"
          className="aspect-[2.35] w-full rounded-xl object-cover sm:aspect-[3.35]" />
        <span className="cat-nap" aria-hidden>z Z</span>
      </div>
      <PageTitle className="mt-9 mb-2 text-4xl xs:text-5xl">{lab.title}</PageTitle>
      <p className="max-w-[60ch] text-[1rem] leading-relaxed text-pretty">{lab.intro}</p>
      <ul className="mt-8 divide-y border-y">
        {items.map((item) => {
          const href = item.localized ? getLocalizedPath(item.href, locale) : item.href
          const ItemLink = item.localized ? Link : 'a'
          return (
            <li key={item.href} className="flex items-center gap-2 sm:gap-5">
              <ItemLink href={href} className="group flex flex-1 items-center gap-3 py-5 sm:gap-5">
                <Image src={`/art/${item.icon ?? 'portfolio'}.webp`} alt="" width={54} height={54}
                  className="size-10 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-rotate-6 sm:size-13" />
                <span className="flex-1">
                  <span className="text-pretty font-semibold text-foreground group-hover:text-primary">
                    {item.title}&nbsp;<FiArrowUpRight aria-hidden className="inline" />
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-pretty">
                    {locale === 'en' ? item.description : item[locale] ?? item.description}
                  </span>
                </span>
              </ItemLink>
              <CopyLink href={href} title={item.title} locale={locale} />
            </li>
          )
        })}
      </ul>
    </Container>
  )
}
