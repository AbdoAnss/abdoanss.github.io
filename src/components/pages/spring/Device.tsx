export function Device({ laptop }: { laptop: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 24 20" shapeRendering="crispEdges" className="w-8 shrink-0 sm:w-10">
      <path fill="#263650" d="M3 1h18v1h1v13H2V2h1z" />
      <path fill={laptop ? '#76c3f5' : '#b6a1fc'} d="M4 3h16v10H4z" />
      <path fill={laptop ? '#3676cc' : '#7561bc'} d="M4 11h3V9h3v2h2V9h2V7h2V5h2v2h2v6H4z" />
      <path fill="#f8f2d0" d="M6 5h3v2H6z" />
      {laptop ? (
        <>
          <path fill="#263650" d="M0 15h24v3H1v-1H0z" />
          <path fill="#bac6dc" d="M1 15h9v1h4v-1h9v2H1z" />
        </>
      ) : (
        <>
          <path fill="#263650" d="M9 15h6v2h3v2H6v-2h3z" />
          <path fill="#aab9d2" d="M10 15h4v2h-4zM7 17h10v1H7z" />
        </>
      )}
    </svg>
  )
}
