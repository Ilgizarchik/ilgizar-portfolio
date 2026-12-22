import { useState } from 'react'
import { MAX_URL, SITE_URL, TELEGRAM_URL, type Locale } from '@/lib/site'
import { trackContactClick } from '@/lib/metrika'

export function caseLink(id: string, locale: Locale) {
  return SITE_URL + '/portfolio/' + (locale === 'en' ? '?lang=en' : '') + '#' + id
}

export function CaseActions({id, locale, title}: {id:string; locale:Locale; title:string}) {
  const [status, setStatus] = useState<'idle'|'copied'|'manual'>('idle')
  const ru = locale === 'ru'
  const url = caseLink(id,locale)
  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setStatus('copied')
      setTimeout(()=>setStatus('idle'),2200)
    } catch { setStatus('manual') }
  }
  const message = (ru ? 'Илгизар, хочу посмотреть демо проекта «' + title + '»' : 'I would like a demo of ' + title) + ' ' + url
  return <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-slate-300">
    <button type="button" className="cursor-pointer hover:text-white" onClick={copy} aria-live="polite">
      {status==='copied' ? (ru?'Скопировано':'Copied') : (ru?'Скопировать ссылку':'Copy link')}
    </button>
    <a className="text-cyan-300 hover:underline" target="_blank" rel="noopener noreferrer"
      onClick={() => trackContactClick('telegram', 'case_actions', locale, id)}
      href={TELEGRAM_URL+'?text='+encodeURIComponent(message)}>{ru?'Запросить демо':'Request a demo'} ↗</a>
    <a className="text-sky-300 hover:underline" target="_blank" rel="noopener noreferrer"
      onClick={() => trackContactClick('max', 'case_actions', locale, id)}
      href={MAX_URL}>MAX ↗</a>
    {status==='manual' && <input readOnly aria-label={ru?'Ссылка на проект':'Case URL'} className="w-full" value={url} onFocus={e=>e.target.select()}/>}
  </div>
}
