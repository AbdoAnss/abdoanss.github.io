import type { Locale } from '@/lib/i18n'
import { Container } from '@/components/layout/Container'
import { HomeContact } from './HomeContact'
import { HomeEducation } from './HomeEducation'
import { HomeExperience } from './HomeExperience'
import { HomeHero } from './HomeHero'
import { HomePosts } from './HomePosts'
import { HomeProjects } from './HomeProjects'
import { HomeTechStack } from './HomeTechStack'

export function Home({ locale = 'en' }: { locale?: Locale }) {
  return (
    <Container className="portfolio space-y-12 sm:space-y-14" lang={locale}>
      <HomeHero locale={locale} />
      <HomeProjects locale={locale} />
      <HomePosts locale={locale} />
      <HomeExperience locale={locale} />
      <HomeEducation locale={locale} />
      <HomeTechStack locale={locale} />
      <HomeContact locale={locale} />
    </Container>
  )
}
