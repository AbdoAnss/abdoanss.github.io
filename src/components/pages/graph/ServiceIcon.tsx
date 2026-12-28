const icons = {
  orders: (
    <>
      <path fill="#34527d" d="M2 1h12v14h-2v-1h-2v1H6v-1H4v1H2z" />
      <path fill="#ecf6ff" d="M3 2h10v11H3z" />
      <path fill="#b8d5f6" d="M11 2h2v11h-2zM3 12h8v1H3z" />
      <path fill="#376db8" d="M5 4h6v2H5zm0 4h6v1H5zm0 2h4v1H5z" />
    </>
  ),
  payment: (
    <>
      <path fill="#663b25" d="M4 1h9v1h2v8h-2v1h-2v3H9v1H3v-1H1V6h1V2h2z" />
      <path fill="#e99127" d="M3 3h11v6H3z" />
      <path fill="#ffdd57" d="M4 2h9v2H4zm7 3h2v1h-2zm0 3h2v1h-2z" />
      <path fill="#663b25" d="M3 5h6v1h2v5H3z" />
      <path fill="#eda428" d="M2 7h8v6H2zm1 6h6v1H3z" />
      <path fill="#ffdf48" d="M3 6h6v2h1v1H2V8h1zm0 4h6v1H3zm0 2h6v1H3z" />
      <path fill="#fff4b0" d="M4 6h3v1H4zm0 4h2v1H4zm0 2h2v1H4z" />
    </>
  ),
  alerts: (
    <>
      <path fill="#672e48" d="M6 1h4v2h2v2h1v5h2v3h-5v2H6v-2H1v-3h2V5h1V3h2z" />
      <path fill="#ff896f" d="M6 4h4v1h2v6H4V5h2zM2 11h12v1H2z" />
      <path fill="#d84954" d="M10 5h2v6H5v-1h5z" />
      <path fill="#ffdf9e" d="M7 2h2v1H7zm0 11h2v1H7zM5 6h2v3H5z" />
    </>
  ),
  rewards: (
    <>
      <path fill="#42305c" d="M4 1h3v1h2V1h3v1h1v3h2v5h-1v5H2v-5H1V5h2V2h1z" />
      <path fill="#eac8ff" d="M2 6h12v3H2zm1 4h10v4H3z" />
      <path fill="#b297e5" d="M11 6h3v3h-3zm-1 4h3v4h-3zm-7 3h7v1H3z" />
      <path fill="#f26183" d="M4 2h2v1h1v2H4zm6 0h2v3H9V3h1zM7 6h2v3H7zm0 4h2v4H7z" />
    </>
  ),
  details: (
    <>
      <path fill="#205459" d="M4 1h8v1h2v12h-2v1H4v-1H2V2h2z" />
      <path fill="#54b5a1" d="M3 3h10v2H3zm1 3h8v3H4zm0 4h8v3H4zm1 3h6v1H5z" />
      <path fill="#a2efd6" d="M4 2h8v2H4zm1 4h2v3H5zm0 4h2v3H5z" />
    </>
  ),
}

export function ServiceIcon({ name }: { name: keyof typeof icons }) {
  return (
    <svg className="size-7 sm:size-8" viewBox="0 0 16 16" aria-hidden shapeRendering="crispEdges">
      {icons[name]}
    </svg>
  )
}
