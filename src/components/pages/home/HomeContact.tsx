import { FiArrowUpRight } from 'react-icons/fi'
import { getDictionary, type Locale } from '@/lib/i18n'
import links from '@/data/links.json'
import { email } from './HomeSocials'

export function HomeContact({ locale }: { locale: Locale }) {
  const { contact } = getDictionary(locale)
  return (
    <section id="contact">
      <h2 className="section-title mb-3">{contact.title}</h2>
      <a className="text-action mr-5 text-foreground" href={'mailto:' + email}>
        {email} <FiArrowUpRight aria-hidden />
      </a>
      <a className="text-action" href={links.social.linkedin}>
        LinkedIn <FiArrowUpRight aria-hidden />
      </a>
    </section>
  )
}
