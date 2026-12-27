import Link from 'next/link'
import Image from 'next/image'
import { Container } from '@/components/layout/Container'
import { PageTitle } from '@/components/layout/PageTitle'
import { buttonVariants } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export default function NotFound() {
  return (
    <Container>
      <section
        aria-labelledby="not-found-title"
        className="py-12 text-center sm:py-16"
      >
        <Image src="/art/cat.webp" width={80} height={80} className="mx-auto" alt="" />
        <p className="mt-6 font-mono text-sm font-medium text-muted-foreground">404</p>
        <PageTitle id="not-found-title" className="mt-2 text-2xl xs:text-3xl">
          Page not found
        </PageTitle>
        <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
          This link may be out of date. You can find my projects and writing on the homepage.
        </p>

        <Link
          href="/"
          className={cn(buttonVariants({ variant: 'default' }), 'mt-6 h-10 px-4')}
        >
          Back to home
        </Link>
      </section>
    </Container>
  )
}
