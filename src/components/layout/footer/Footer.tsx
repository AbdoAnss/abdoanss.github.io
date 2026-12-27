import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi'
import { Container } from '@/components/layout/Container'
import links from '@/data/links.json'
import siteMetadata from '@/data/metadata.json'
import { FooterYear } from './FooterYear'

export function Footer() {
  return (
    <footer>
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t py-7 text-xs">
          <span>© <FooterYear /> {siteMetadata.name}</span>
          <a href={links.source} className="ml-auto inline-flex items-center gap-1 hover:text-primary">
            GitHub <FiArrowUpRight aria-hidden />
          </a>
          <a href="#top" aria-label="Back to top" className="p-2 hover:text-primary">
            <FiArrowUp className="size-4" />
          </a>
        </div>
      </Container>
    </footer>
  )
}
