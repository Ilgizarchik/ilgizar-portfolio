import { useState } from 'react'
import notes from '../../chat/knowledge.json'
import type { Locale } from '@/lib/site'

const entries = Object.values(notes)
const steps = entries.filter(item => 'kind' in item && item.kind === 'method')
const teams = entries.filter(item => 'kind' in item && item.kind === 'scenario')

export function IntegrationProcess({ locale }: { locale: Locale }) {
  const [team, setTeam] = useState(0)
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
      <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.025] p-5 md:p-7">
        <h4 className="text-lg font-semibold">{ru ? 'Что можно автоматизировать в вашем отделе' : 'What your team could automate'}</h4>
        <div className="my-4 flex flex-wrap gap-2">
          {teams.map((item, index) => (
            <button type="button" key={item.ru[0]} aria-pressed={team === index} onClick={() => setTeam(index)}
              className="cursor-pointer rounded-full border border-white/15 px-3 py-1.5 text-sm text-slate-300 transition-colors hover:border-amber-400/60 aria-pressed:border-amber-400/40 aria-pressed:bg-amber-400/10 aria-pressed:text-amber-300">
              {item[locale][0]}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="max-w-3xl leading-relaxed text-slate-200">{teams[team][locale][1]}</p>
      </div>
    </div>
  )
}
