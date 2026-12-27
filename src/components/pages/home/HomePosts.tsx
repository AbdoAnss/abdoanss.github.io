import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { getAllPosts } from '@/lib/posts'
import { getDictionary, getLocalizedPath, type Locale } from '@/lib/i18n'

export function HomePosts({ locale }: { locale: Locale }) {
  const posts = getAllPosts().slice(0, 3)
  const dict = getDictionary(locale).posts
  if (!posts.length) return null

  const date = new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' })
  return (
    <section>
      <div className="mb-2 flex items-center justify-between">
        <h2 className="section-title">{dict.title}</h2>
        <Link href={getLocalizedPath('/posts', locale)} className="text-action">
          {dict.view_all} <FiArrowRight aria-hidden />
        </Link>
      </div>
      <ul className="divide-y border-y">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/posts/${post.slug}`} className="flex items-baseline justify-between gap-5 py-4 text-foreground hover:text-primary">
              <span className="font-medium text-pretty">{post.title}</span>
              <time className="shrink-0 font-mono text-xs text-muted-foreground" dateTime={post.publishedAt}>
                {date.format(new Date(post.publishedAt))}
              </time>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
