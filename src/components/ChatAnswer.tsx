import type { ReactNode } from 'react'

function inline(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .split(/(\*\*[^*]+\*\*|__[^_]+__)/g)
    .map((part, i) => i % 2
      ? <strong key={i} className="font-bold">{part.slice(2, -2)}</strong>
      : part.replace(/\*\*|__|`/g, '').replace(/\*$/, ''))
}

export function ChatAnswer({ text }: { text: string }) {
  const blocks: ReactNode[] = []
  const lines = text.trim().split(/\r?\n/).map(line => line.trim())
  const bullet = /^[-*•]\s+/
  const number = /^\d+[.)]\s+/
  for (let i = 0; i < lines.length;) {
    const line = lines[i]
    const marker = bullet.test(line) ? bullet : number.test(line) ? number : null
    if (marker) {
      const List = marker === bullet ? 'ul' : 'ol'
      const items = []
      while (i < lines.length && marker.test(lines[i])) {
        items.push(<li key={i}>{inline(lines[i].replace(marker, ''))}</li>)
        i++
      }
      blocks.push(<List key={i-1} className={List === 'ul' ? 'list-disc pl-5' : 'list-decimal pl-5'}>{items}</List>)
    } else {
      if (line) {
        const heading = /^#{1,6}\s+/.test(line) || /^[^:]{1,60}:$/.test(line)
        const content = inline(line.replace(/^#{1,6}\s+/, ''))
        blocks.push(<p key={i}>{heading ? <strong>{content}</strong> : content}</p>)
      }
      i++
    }
  }
  return <div className="space-y-1.5">{blocks}</div>
}
