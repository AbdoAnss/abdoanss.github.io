import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'
import { formatDate } from '@/lib/utils'
import type { Post } from '@/lib/posts'

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="border-t pt-5 pb-3">
      <Link href={`/posts/${post.slug}`} className="group block">
        <time className="font-mono text-xs" dateTime={post.publishedAt}>
          {formatDate(post.publishedAt)}
        </time>
        <h2 className="mt-1 flex items-baseline justify-between gap-4 text-lg font-semibold tracking-tight text-foreground group-hover:text-primary">
          {post.title}
          <FiArrowUpRight className="shrink-0 self-start mt-1" aria-hidden />
        </h2>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed">{post.summary}</p>
      </Link>
    </article>
  )
}
