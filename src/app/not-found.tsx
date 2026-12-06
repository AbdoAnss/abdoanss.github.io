import Link from 'next/link'
import { LuAnchor, LuCompass } from 'react-icons/lu'
import { Container } from '@/components/layout/Container'
import { PageTitle } from '@/components/layout/PageTitle'
import { buttonVariants } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export default function NotFound() {
  return (
    <Container>
      <section
        aria-labelledby="not-found-title"
        className="rounded-xl border border-amber-200/80 bg-linear-to-b from-amber-50 to-background px-5 py-12 text-center sm:px-10 sm:py-16 dark:border-amber-400/20 dark:from-amber-950/25"
      >
        <div
          aria-hidden="true"
          className="mx-auto grid size-24 place-items-center rounded-full border border-dashed border-amber-600/45 text-amber-800 dark:text-amber-300"
        >
          <div className="grid size-19 place-items-center rounded-full border border-amber-600/40 bg-amber-100/75 shadow-sm dark:bg-amber-950/65">
            <LuCompass className="size-11 rotate-12" strokeWidth={1.25} />
          </div>
        </div>

        <p className="mt-6 font-mono text-sm font-medium text-muted-foreground">404</p>
        <PageTitle id="not-found-title" className="mt-2 text-2xl xs:text-3xl">
          Lost in the Grand Line
        </PageTitle>
        <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
          This page is missing. The Log Pose says it&apos;s time to head back to port.
        </p>

        <Link
          href="/"
          className={cn(buttonVariants({ variant: 'default' }), 'mt-6 h-10 px-4 text-amber-950')}
        >
          <LuAnchor aria-hidden="true" />
          Back to home
        </Link>
      </section>
    </Container>
  )
}
