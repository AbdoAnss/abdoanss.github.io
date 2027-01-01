import { FiArrowUpRight } from 'react-icons/fi'
import { certifications } from '@/data/certifications'
import { getDictionary, type Locale } from '@/lib/i18n'

function Medal({ id }: { id: typeof certifications[number]['id'] }) {
  const java = id === 'java'
  return (
    <svg aria-hidden viewBox="0 0 32 32" shapeRendering="crispEdges"
      className="size-12 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-rotate-6">
      {/* Folded ribbons */}
      <path fill="#1e203d" d="M7 16h18v5h2v5h2v5h-4v-2h-4v3h-4v-6h-2v6h-4v-3H7v2H3v-5h2v-5h2Z" />
      <path fill={java ? '#d63c38' : '#3268c4'} d="M9 19h6v5h-2v6h-1v-3H7v1H5v-2h2v-5h2Zm8 0h6v2h2v5h2v2h-2v-1h-5v3h-1v-6h-2Z" />
      {/* Gold setting */}
      <path fill="#1e203d" d="M11 0h10v2h4v2h2v4h2v10h-2v4h-3v2h-4v2h-8v-2H8v-2H5v-4H3V8h2V4h2V2h4Z" />
      <path fill="#e9922c" d="M11 2h10v2h4v4h2v10h-2v3h-3v2H10v-2H7v-3H5V8h2V4h4Z" />
      <path fill="#ffda62" d="M11 2h10v2h4v4h2v6h-3v4h-4v3H8v-3H5V8h2V4h4Z" />
      <path fill="#fff6b1" d="M11 2h7v2h-7zM7 5h3v3H7zM5 9h2v5H5z" />
      <path fill={java ? '#a73128' : '#163062'} d="M12 4h8v2h3v3h2v7h-2v3h-3v2h-8v-2H9v-3H7V9h2V6h3Z" />
      {java ? (
        <>
          <path fill="#ffe6b1" d="M14 6h2v2h-2v2h-2V8h2zm4 0h2v2h-2v2h-2V8h2Z" />
          <path fill="#fff9ee" fillRule="evenodd" d="M10 11h13v4h-2v1h-3v1h-6v-2h-2zm9 1v2h2v-2Z" />
          <path fill="#ffce76" d="M11 18h10v1H11z" />
        </>
      ) : (
        <>
          <path fill="#91cfff" d="M13 7h5v2h2v2h2v4H10v-5h3Z" />
          <path fill="#f4fbff" d="M13 7h5v2h-3v2h-3v2h-2v-3h3Z" />
          <path fill="#ffbb38" d="M11 16h3v1h5v-1h3v2h-3v1h-6v-1h-2Z" />
        </>
      )}
    </svg>
  )
}

export function HomeCertifications({ locale }: { locale: Locale }) {
  const labels = getDictionary(locale).certifications
  return (
    <section id="certifications" aria-labelledby="certifications-title" className="mt-8 sm:mt-10">
      <h2 id="certifications-title" className="section-title mb-2">{labels.title}</h2>
      <ul className="grid gap-x-3 gap-y-5 border-t pt-5 sm:grid-cols-2 md:gap-x-6">
        {certifications.map(cert => (
          <li key={cert.id} className={`relative flex w-fit items-start gap-3 sm:max-md:gap-2 ${'url' in cert ? 'group' : ''}`}>
            <Medal id={cert.id} />
            <div className="flex flex-col items-start">
              <h3 lang="en" className="font-semibold tracking-tight text-foreground">{cert.title}</h3>
              <p lang="en" className="text-sm">
                {cert.id === 'aws' && <>{cert.issuer} · </>}{cert.level}
              </p>
              {'url' in cert ? (
                <a href={cert.url}
                  className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-primary underline-offset-4 after:absolute after:inset-0 hover:underline focus-visible:underline">
                  {labels.verify}
                  <FiArrowUpRight aria-hidden className="size-3.5" />
                </a>
              ) : (
                <p className="mt-1.5 text-xs">{labels.exam} <span className="font-mono">{cert.exam}</span></p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
