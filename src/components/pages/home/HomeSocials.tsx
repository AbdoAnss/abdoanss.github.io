import { FaLinkedin } from 'react-icons/fa6'
import { FiArrowUpRight, FiMail } from 'react-icons/fi'
import { SiGithub, SiSubstack } from 'react-icons/si'
import links from '@/data/links.json'
import { getDictionary, type Locale } from '@/lib/i18n'

export const email = links.email.replace(' [@] ', '@')

export function HomeSocials({ locale }: { locale: Locale }) {
  const { hero } = getDictionary(locale)
  const platforms = [
    { name: hero.email, href: 'mailto:' + email, Icon: FiMail },
    { name: 'GitHub', href: links.social.github, Icon: SiGithub },
    { name: 'LinkedIn', href: links.social.linkedin, Icon: FaLinkedin },
    { name: 'Substack', href: links.social.substack, Icon: SiSubstack },
  ]

  return (
    <ul className="mt-4 grid grid-cols-[auto_auto] justify-start gap-x-6 gap-y-1 text-foreground xs:flex xs:flex-wrap">
      {platforms.map(({ name, href, Icon }) => (
        <li key={href}>
          <a href={href} className="text-action group">
            <Icon aria-hidden className="size-4" />
            {name}
            <FiArrowUpRight aria-hidden className="-ml-1 size-3.5 text-muted-foreground motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </li>
      ))}
    </ul>
  )
}
