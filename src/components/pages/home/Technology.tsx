import { FaJava } from 'react-icons/fa6'
import {
  FiActivity, FiBarChart2, FiCode, FiCpu, FiDatabase, FiFileText, FiGitMerge,
  FiGlobe, FiGrid, FiLayers, FiLock, FiMousePointer, FiShare2,
} from 'react-icons/fi'
import {
  SiApacheairflow, SiApachekafka, SiApachespark, SiCelery, SiDatabricks, SiDjango,
  SiDocker, SiFastapi, SiGit, SiGithubactions, SiGo, SiJenkins, SiLinux,
  SiModelcontextprotocol, SiNeo4J, SiNextdotjs, SiNodedotjs, SiPandas,
  SiPostgresql, SiPrisma, SiPydantic, SiPython, SiReact, SiRedis, SiSap,
  SiSpringboot, SiSqlite, SiTailwindcss, SiTypescript,
} from 'react-icons/si'
import type { IconType } from 'react-icons'

const icons: Record<string, [IconType, string]> = {
  Go: [SiGo, 'text-[#009dbb]'],
  Java: [FaJava, 'text-orange-600'],
  Python: [SiPython, 'text-[#3776ab] dark:text-sky-400'],
  'Spring Boot': [SiSpringboot, 'text-[#6db33f]'],
  Django: [SiDjango, 'text-emerald-800 dark:text-emerald-400'],
  FastAPI: [SiFastapi, 'text-teal-600'],
  'Node.js': [SiNodedotjs, 'text-[#5fa04e]'],
  REST: [FiGlobe, 'text-sky-600'],
  gRPC: [FiShare2, 'text-teal-600'],
  Airflow: [SiApacheairflow, 'text-cyan-600'],
  PySpark: [SiApachespark, 'text-orange-600'],
  'Delta Lake': [FiDatabase, 'text-sky-600'],
  dbt: [FiGitMerge, 'text-orange-500'],
  Databricks: [SiDatabricks, 'text-red-500'],
  Pandas: [SiPandas, 'text-[#150458] dark:text-[#e70488]'],
  Kafka: [SiApachekafka, 'text-foreground'],
  PostgreSQL: [SiPostgresql, 'text-[#4169e1] dark:text-blue-400'],
  Redis: [SiRedis, 'text-red-500'],
  Neo4j: [SiNeo4J, 'text-blue-500'],
  SQLite: [SiSqlite, 'text-sky-600'],
  Prisma: [SiPrisma, 'text-foreground'],
  'Pydantic AI': [SiPydantic, 'text-pink-600'],
  MCP: [SiModelcontextprotocol, 'text-foreground'],
  Joule: [FiCpu, 'text-indigo-500'],
  'SAP BTP': [SiSap, 'text-sky-600'],
  'S/4HANA': [FiLayers, 'text-blue-500'],
  Celery: [SiCelery, 'text-[#459141]'],
  Playwright: [FiMousePointer, 'text-emerald-600'],
  Tesseract: [FiFileText, 'text-sky-600'],
  Panel: [FiGrid, 'text-blue-500'],
  Bokeh: [FiBarChart2, 'text-rose-500'],
  'React Flow': [FiActivity, 'text-pink-500'],
  TypeScript: [SiTypescript, 'text-[#3178c6]'],
  'Next.js': [SiNextdotjs, 'text-foreground'],
  React: [SiReact, 'text-cyan-500'],
  'Tailwind CSS': [SiTailwindcss, 'text-cyan-600'],
  NextAuth: [FiLock, 'text-purple-500'],
  Docker: [SiDocker, 'text-blue-500'],
  Linux: [SiLinux, 'text-amber-500'],
  Git: [SiGit, 'text-orange-600'],
  'GitHub Actions': [SiGithubactions, 'text-blue-500'],
  Jenkins: [SiJenkins, 'text-red-500'],
}

export function Technology({ name }: { name: string }) {
  const [Icon, color] = icons[name] ?? [FiCode, 'text-muted-foreground']
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <Icon aria-hidden className={`size-3.5 shrink-0 ${color}`} />
      {name}
    </span>
  )
}
