import notes from '../../chat/knowledge.json'
import type { Locale } from '@/lib/site'

const entries = Object.values(notes)
const steps = entries.filter(item => 'kind' in item && item.kind === 'method')

export function IntegrationProcess({ locale }: { locale: Locale }) {
  const ru = locale === 'ru'
  return (
    <div className="mt-12 border-t border-white/10 pt-9">
      <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
        {ru ? 'Как я внедряю ИИ' : 'How I implement AI'}
      </h3>
      <ol className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map(({ [locale]: [title, body] }, index) => (
          <li key={title}>
            <h4 className="flex items-center gap-3 font-semibold">
              <span className="font-mono text-sm text-amber-400">0{index + 1}</span>{title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{body}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
