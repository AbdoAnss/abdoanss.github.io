'use client'

import { playSound } from '@/lib/sounds'

import { useState, type ReactNode } from 'react'
import { FiChevronDown } from 'react-icons/fi'

interface ProjectListProps {
  title: string
  more: string
  less: string
  children: ReactNode[]
}

export function ProjectList({ title, more, less, children }: ProjectListProps) {
  const [expanded, setExpanded] = useState(false)
  const limit = 4
  return (
    <>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <h2 className="section-title">{title}</h2>
        {children.length > limit && (
          <button
            type="button"
            className="text-action shrink-0 max-xs:text-xs"
            aria-expanded={expanded}
            aria-controls="project-list"
            onClick={() => {
              playSound()
              setExpanded(!expanded)
            }}
          >
            {expanded ? less : more + ' (' + children.length + ')'}
            <FiChevronDown aria-hidden className={expanded ? 'rotate-180' : ''} />
          </button>
        )}
      </div>
      <ol id="project-list" className="divide-y border-y">
        {expanded ? children : children.slice(0, limit)}
      </ol>
    </>
  )
}
