export const frame = { width: 1760, height: 860, inset: 40, photoHeight: 560 }
const paper = '#fff9e9'
const ink = '#173865'

export async function loadArtwork() {
  const [day, night, cat] = await Promise.all(['paris-day', 'paris-night', 'cat'].map(async name => {
    const image = new Image()
    image.src = `/art/${name}.webp`
    await image.decode()
    return image
  }))
  await document.fonts.ready
  return { day, night, cat }
}

function stamp(ctx: CanvasRenderingContext2D, cat: HTMLImageElement) {
  ctx.save()
  ctx.translate(1595, 716)
  ctx.rotate(0.085)
  ctx.fillStyle = '#bb463c'
  ctx.fillRect(-88, -88, 176, 176)
  ctx.fillStyle = paper
  for (let i = -80; i <= 80; i += 16) {
    for (const edge of [-88, 88]) {
      ctx.beginPath()
      ctx.arc(i, edge, 5, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(edge, i, 5, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.fillRect(-73, -73, 146, 146)
  ctx.drawImage(cat, -64, -64)
  ctx.restore()

  ctx.save()
  ctx.translate(1430, 722)
  ctx.rotate(-0.14)
  ctx.globalAlpha = 0.78
  ctx.strokeStyle = ink
  ctx.lineWidth = 4
  for (const radius of [74, 85]) {
    ctx.beginPath()
    ctx.arc(0, 0, radius, 0, Math.PI * 2)
    ctx.stroke()
  }
  for (const y of [-20, 0, 20]) {
    ctx.beginPath()
    ctx.moveTo(83, y)
    ctx.bezierCurveTo(110, y - 20, 135, y + 20, 166, y)
    ctx.stroke()
  }
  ctx.fillStyle = ink
  ctx.textAlign = 'center'
  ctx.font = 'bold 33px monospace'
  ctx.fillText('PARIS', 0, -8)
  ctx.font = 'bold 22px monospace'
  ctx.fillText('FRANCE', 0, 30)
  ctx.restore()
}

// Keep the slider outside the canvas so the preview doubles as the print file.
export function paintCard(canvas: HTMLCanvasElement, art: Awaited<ReturnType<typeof loadArtwork>>, daylight: number, message: string) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const { width, height, inset } = frame
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, width, height)
  ctx.drawImage(art.night, inset, inset)
  const split = Math.round((width - 2 * inset) * daylight / 100)
  if (split) {
    ctx.drawImage(art.day, 0, 0, split, frame.photoHeight, inset, inset, split, frame.photoHeight)
  }

  const serif = getComputedStyle(canvas).getPropertyValue('--font-newsreader') || 'Georgia'
  ctx.fillStyle = ink
  ctx.font = `500 100px ${serif}`
  const size = Math.min(100, 100 * 1230 / Math.max(1, ctx.measureText(message).width))
  ctx.font = `500 ${size}px ${serif}`
  ctx.fillText(message, 62, 730)
  ctx.font = '32px monospace'
  ctx.fillText('PARIS, FR   /   ABDOANSS.GITHUB.IO', 66, 793)
  stamp(ctx, art.cat)
  for (let x = -10; x < width; x += 64) {
    ctx.fillStyle = (x + 10) % 128 ? '#c84741' : ink
    ctx.beginPath()
    ctx.moveTo(x, height)
    ctx.lineTo(x + 16, height - 16)
    ctx.lineTo(x + 50, height - 16)
    ctx.lineTo(x + 34, height)
    ctx.fill()
  }
}
