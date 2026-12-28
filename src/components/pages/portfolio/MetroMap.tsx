import type { CSSProperties } from 'react'
import styles from './Metro.module.css'

type Point = [number, number]

// Each third point is a station. Use the track lengths for the train's motion
// so a jump across several stations still follows all the bends.
function route(width: number, points: Point[]) {
  let length = 0
  const stops = points.flatMap(([x, y], i) => {
    if (i) length += Math.hypot(x - points[i - 1][0], y - points[i - 1][1])
    return i % 3 === 0 ? [{ x: x / width * 100, y: y / 300 * 100, distance: length }] : []
  })
  const path = 'M' + points.map(point => point.join(' ')).join(' L')
  return { width, path, stops, length }
}

const wide = route(680, [
  [70, 176], [111, 176], [197, 90], [240, 90], [281, 90],
  [381, 190], [426, 190], [477, 190], [561, 106], [606, 106],
])
const narrow = route(340, [
  [46, 176], [59, 176], [97, 90], [128, 90], [159, 90],
  [197, 190], [213, 190], [230, 190], [262, 106], [294, 106],
])

export function stationPosition(index: number) {
  return {
    '--wide-x': wide.stops[index].x + '%', '--narrow-x': narrow.stops[index].x + '%',
    top: wide.stops[index].y + '%',
  } as CSSProperties
}

function Train() {
  return (
    <g shapeRendering="crispEdges" transform="translate(-34 -63)">
      <path fill="#14284b" d="M18 6h32v6h10v4h5v6h3v30h-7v5H50v-5H18v5H7v-5H0V22h3v-6h5v-4h10Z" />
      <path fill="#fffef4" d="M8 16h52v4h4v27H4V20h4Z" />
      <path fill="#0ba496" d="M4 34h60v12H4zM21 9h26v3H21z" />
      <path fill="#14284b" d="M7 20h10v12H7zM51 20h10v12H51zM20 19h28v19H20z" />
      <path fill="#9be4ff" d="M9 22h6v7H9zM53 22h6v7h-6z" />
      <image href="/art/cat.webp" x="13" y="-4" width="42" height="42" />
      <path fill="#ffdf69" d="M6 37h6v5H6zm50 0h6v5h-6z" />
      <path stroke="#14284b" strokeWidth="3" d="M24 42h20" />
    </g>
  )
}

export function MetroMap({ compact = false, stop }: { compact?: boolean; stop: number }) {
  const { width, path, length, stops } = compact ? narrow : wide
  const unit = width / 680
  const id = compact ? 'small' : 'large'
  return (
    <svg aria-hidden className={compact ? styles.narrow : styles.wide} viewBox={`0 0 ${width} 300`}>
      <defs>
        <pattern id={`streets-${id}`} width="78" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(-23)">
          <path stroke="var(--street)" strokeWidth="4" fill="none" d="M0 0V60H78V0H0M31 0v60M31 32h47" />
        </pattern>
        <g id={`tree-${id}`} shapeRendering="crispEdges">
          <path fill="#735547" d="M-2-10h4V0h-4z" />
          <path fill="#318568" d="M-4-26h8v4h4v5h3v8H7v3H-7v-3h-4v-8h3v-5h4Z" />
          <path fill="#82bd6d" d="M-4-26h8v4h2v8H2v4h-9v-3h-2v-5h2v-4h3Z" />
          <path fill="#c5df7e" d="M-4-22h4v4h-4z" />
        </g>
        <g id={`bridge-${id}`}>
          <path stroke="#b0a997" strokeWidth="14" d="M0 -25V25" />
          <path stroke="#fffaf0" strokeWidth="10" d="M0 -26V26" />
        </g>
      </defs>
      <g transform={`scale(${unit} 1)`}>
        <path fill="var(--city)" d="M0 0h680v300H0z" />
        <path fill={`url(#streets-${id})`} d="M0 0h680v300H0z" />
        <path fill="none" stroke="var(--street)" strokeWidth="9" d="M-10 85L700 272M140-15L340 310M694 21L-10 251M408-6L319 300M612-5L520 300" />
        <path fill="var(--park)" d="M0 0H143L96 66 18 83 0 65ZM389 0H562L520 44H423ZM526 235L560 173 691 209V260H555ZM0 254L92 277 113 300H0Z" />
        <path fill="none" stroke="var(--seine)" strokeWidth="32" d="M-25 141C53 148 97 260 199 260S303 209 376 237 504 320 592 275 645 240 696 260" />
        <path fill="none" stroke="#f07c87" strokeWidth="6" d={compact ? "M126-5L256 90V143L317 220V310" : "M126-5L240 90V143L317 220V310"} />
        <path fill="none" stroke="#4cb19e" strokeWidth="6" d="M546-5L426 115V190L305 311" />
        <path fill="none" stroke="#b69bcb" strokeWidth="5" d="M334-8L407 65H620L690 135" />
        {!compact && [[189, 50], [240, 143], [317, 220], [354, 262], [426, 115], [496, 45], [556, 65]].map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="5" fill="#fff" stroke="#495275" strokeWidth="2.5" />
        ))}
      </g>
      <use href={`#bridge-${id}`} transform={`translate(${152 * unit} 252) rotate(19)`} />
      <use href={`#bridge-${id}`} transform={`translate(${540 * unit} 291) rotate(-10)`} />
      <g transform={`translate(${compact ? 47 : 96} 101) scale(${compact ? 0.78 : 1})`}>
        <path d="M-52 1h103" stroke="#8baf80" strokeWidth="5" />
        <use href={`#tree-${id}`} x="-40" />
        <use href={`#tree-${id}`} x="41" />
        <g shapeRendering="crispEdges" fill="var(--tower)">
          <path d="M-2-91h4v12h3v7h-10v-7h3ZM-6-71H6v14h2v11h3v10h4v6h4v5h-38v-5h4v-6h4v-10h3v-11h2Z" />
          <path d="M-19-24h38v6h4v7h5v6h5v6H17v-9h-5v-5h-24v5h-5v9h-16v-6h5v-6h5v-7h4Z" />
          <path fill="var(--city)" d="M-2-55h4v10h2v7h3v7H-7v-7h3v-7h2ZM-14-24h28v4h-28Z" />
          <path fill="#ce7650" d="M-21-29h42v4h-42zM-11-47h22v4h-22z" />
        </g>
      </g>
      <g transform={`translate(${width - (compact ? 45 : 86)} 243) scale(${compact ? 0.68 : 1})`}>
        {[-45, -15, 15].map((x, i) => (
          <g key={x} transform={`translate(${x} ${i === 1 ? -9 : 0})`} shapeRendering="crispEdges">
            <path fill={`var(--wall, ${['#e8b68c', '#f3cf98', '#ef9e81'][i]})`} d="M0-40h30V9H0z" />
            <path fill="#42557d" d="M0-40v-7h4v-8h4v-5h14v-6h4v19h4v7Z" />
            <path fill="#fff9db" d="M0-40h30v3H0zM0-14h30v3H0zM12-53h6v7h-6Z" />
            <path fill="var(--windows)" d="M6-33h6v7H6zM18-33h6v7h-6zM6-23h6v7H6zM18-23h6v7h-6zM11-7h8V0h-8Z" />
          </g>
        ))}
        <path stroke="#a1c783" strokeWidth="13" d="M-50 6H55" />
        <use href={`#tree-${id}`} x="-51" />
        <use href={`#tree-${id}`} x="44" />
      </g>
      <g transform={`translate(${244 * unit} 254) rotate(-12)`}>
        <path fill="#fff" d="M-15-12h28v10h-28z" />
        <path fill="#28436e" d="M-12-10h6v5h-6zM-3-10h6v5h-6zM6-10h5v5H6Z" />
        <path fill="#c54944" d="M-24-3h49l-7 8h-35Z" />
      </g>
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path d={path} stroke="#192c55" strokeWidth="16" />
        <path d={path} stroke="#ffce34" strokeWidth="10" />
      </g>
      <g className={styles.train} style={{ offsetPath: `path('${path}')`, offsetDistance: stops[stop].distance / length * 100 + '%' }}>
        <g transform={compact ? 'scale(0.88)' : undefined}>
          <Train />
          {stop === stops.length - 1 && (
            <g transform="translate(-37 -75)">
              <path className={styles.heart} fill="#f43859" stroke="#fff9e9" strokeWidth="1.5"
                d="M0 4h4V0h6v4h4V0h6v4h4v9h-4v4h-4v4H8v-4H4v-4H0Z" />
            </g>
          )}
        </g>
      </g>
    </svg>
  )
}
