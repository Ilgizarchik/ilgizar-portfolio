import {
  AudioLines, BookOpen, CheckCircle2, Clock3, Contact, Database, Globe,
  LayoutGrid, MessageSquare, Moon, Search, Send, Server, Table2, UserRound,
  type LucideIcon,
} from 'lucide-react'
import styles from './ProcessDiagram.module.css'

type Shape = LucideIcon | 'document'
type Diagram = { before: Shape[]; source: Shape; targets: Shape[] }

const diagrams: Record<string, Diagram> = {
  ainews: { before: ['document', 'document', 'document'], source: 'document', targets: [CheckCircle2, CheckCircle2, CheckCircle2] },
  medbot: { before: [MessageSquare, Moon, Clock3], source: AudioLines, targets: [CheckCircle2] },
  'sales-agent': { before: [Search, BookOpen, 'document'], source: 'document', targets: [Send] },
  'saas-hub': { before: [Server, Server, Server], source: Database, targets: [Globe, Globe, Globe] },
  'urfirma-ai': { before: [MessageSquare, Search, 'document'], source: MessageSquare, targets: [Contact] },
  drevo: { before: [Table2, Table2, Table2], source: UserRound, targets: [UserRound, UserRound] },
}

function SymbolAt({ icon: Icon, x, y, size }: { icon: Shape; x: number; y: number; size: number }) {
  if (Icon === 'document') {
    return (
      <g transform={`translate(${x - 11} ${y - 15})`}>
        <rect width="22" height="30" rx="4" />
        <path d="M5 8h12M5 14h12M5 20h7" />
      </g>
    )
  }
  return <Icon x={x - size / 2} y={y - size / 2} size={size} strokeWidth={1.7} />
}

export function ProcessDiagram({ id, after, animate }: { id: string; after: boolean; animate: boolean }) {
  const { before, source, targets } = diagrams[id] ?? {
    before: ['document', 'document', 'document'], source: LayoutGrid, targets: [CheckCircle2],
  }
  const multiple = targets.length > 1
  const offsets = multiple ? (targets.length === 2 ? [20, 60] : [11, 40, 69]) : [40]
  const end = multiple ? 72 : 68

  return (
    <svg aria-hidden="true" viewBox="0 0 100 80" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
      className={`w-full ${animate ? styles.playing : ''} ${after ? 'text-emerald-300' : 'text-slate-400'}`}>
      {!after ? (
        <>
          <path d="M28 40h8m28 0h8" strokeDasharray="2 3" />
          {before.map((icon, index) => (
            <g key={index} className={styles.step} style={{ animationDelay: `${index * 0.17}s` }}>
              <SymbolAt icon={icon} x={16 + index * 34} y={40} size={25} />
            </g>
          ))}
        </>
      ) : (
        <>
          <SymbolAt icon={source} x={15} y={40} size={26} />
          {offsets.map((y, index) => {
            const path = `M29 40 C49 40 48 ${y} ${end} ${y}`
            const delay = 0.68 + index * 0.12
            return (
              <g key={y}>
                <path d={path} opacity=".18" />
                <path d={path} pathLength="1" className={styles.line} style={{ animationDelay: `${delay}s` }} />
                {!multiple && <path d="m63 35 5 5-5 5" />}
                <g className={styles.target} style={{ animationDelay: `${delay + 0.46}s` }}>
                  <SymbolAt icon={targets[index]} x={84} y={y} size={multiple ? 19 : 26} />
                </g>
              </g>
            )
          })}
        </>
      )}
    </svg>
  )
}
