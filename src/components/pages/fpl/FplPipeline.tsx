'use client'

import { useState } from 'react'
import { FiArrowUpRight, FiCode, FiDatabase, FiGitMerge } from 'react-icons/fi'
import { SiApachespark, SiGo } from 'react-icons/si'
import type { Locale } from '@/lib/i18n'
import { playSound } from '@/lib/sounds'
import { fplContent } from './content'
import styles from './Fpl.module.css'

const stages = [
  { icon: SiGo, path: 'airflow/dags/fpl_hourly_player_performances.py', tool: 'Go + Airflow' },
  { icon: FiDatabase, path: 'ingestion/internal/storage/s3.go', tool: 'SeaweedFS' },
  { icon: SiApachespark, path: 'spark/transformations/player_snapshots.py', tool: 'PySpark' },
  { icon: FiGitMerge, path: 'dbt/models/marts/mart_player_form.sql', tool: 'dbt' },
]

export function FplPipeline({ locale, repository }: { locale: Locale; repository: string }) {
  const text = fplContent[locale]
  const [stage, setStage] = useState(0)
  return (
    <section aria-labelledby="fpl-pipeline">
      <h2 id="fpl-pipeline" className={styles.heading}>{text.pipeline}</h2>
      <p className="mt-1.5 text-pretty">{text.pipelineNote}</p>
      <fieldset className={styles.stages}>
        <legend className="sr-only">{text.pipeline}</legend>
        {stages.map(({ icon: Icon, tool }, index) => (
          <label key={tool}>
            <input className="sr-only" name="stage" type="radio" checked={stage === index}
              onChange={() => { setStage(index); playSound() }} />
            <Icon aria-hidden />
            {tool}
          </label>
        ))}
      </fieldset>
      <div role="status" aria-atomic="true" className="text-pretty">
        <strong className="font-semibold text-foreground">{text.layers[stage][0]}. </strong>
        {text.layers[stage][1]}
      </div>
      <a className="text-action mt-1 text-primary" href={`${repository}/blob/main/${stages[stage].path}`}>
        <FiCode aria-hidden />{text.code}<FiArrowUpRight aria-hidden />
      </a>
    </section>
  )
}
