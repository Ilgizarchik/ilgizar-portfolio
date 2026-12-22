'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, X, RotateCcw } from 'lucide-react'
import { AssistantPortrait } from './AssistantPortrait'
import { ChatAnswer } from './ChatAnswer'
import { AssistantMark } from './AssistantMark'
import { CaseActions, caseLink } from './cases/CaseActions'
import { CASES_DATA_BY_LOCALE } from '@/data/cases'
import { MAX_URL, TELEGRAM_URL, type Locale } from '@/lib/site'
import { trackChatQuestion, trackContactClick } from '@/lib/metrika'

const api = 'https://141.98.163.111:9443'
type Turn = { q: string; text: string; ids: string[]; sources?: string[]; ai?: boolean; hybrid?: boolean; ms?: number; search_ms?: number; preset?: string; memory?: boolean; blocked?: boolean; action?: 'hire'|'discuss'|'demo' }

function chatHistory(turns: Turn[]) {
  const safeTurns = turns.filter(turn => !turn.blocked && turn.q)
  if (!safeTurns.length) return []
  // Keep the opening question even when older answers leave the context window.
  const first = safeTurns[0]?.q ?? ''
  let remaining = 16000 - first.length
  const recent = []
  for (const turn of safeTurns.slice(1).slice(-6).reverse()) {
    if (turn.q.length > remaining) break
    const text = turn.text.slice(0, Math.min(3000, remaining - turn.q.length))
    recent.unshift({q: turn.q, text})
    remaining -= turn.q.length + text.length
  }
  if (first) recent.unshift({q: first, text: safeTurns.length <= 6 ? safeTurns[0].text.slice(0, Math.min(3000,remaining)) : ''})
  return recent
}

import { Hat } from './seasonal'

export function PortfolioChat({festive, lang, open, onOpen, onClose, onCase, onOpenPolicy, hidden}: {
  festive?: boolean
  lang: Locale; open: boolean; onOpen: () => void; onClose: () => void
  onCase: (id: string) => void; onOpenPolicy: () => void; hidden: boolean
}) {
  const ru = lang === 'ru'
  const t = (a: string,b: string) => ru ? a : b
  const dialog = useRef<HTMLDialogElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  const savedScroll = useRef<number | null>(null)
  const field = useRef<HTMLTextAreaElement>(null)
  const [turns,setTurns] = useState<Turn[]>([])
  const lastInput = useRef(-Infinity)
  const [answer,setAnswer] = useState(0)
  const [busy,setBusy] = useState(false)
  const [mode,setMode] = useState<'question'|'job'|'task'>('question')
  const job = mode === 'job'
  const task = mode === 'task'
  const [draft,setDraft] = useState('')
  const [ready,setReady] = useState(false)
  const welcome = !turns.length && mode === 'question'
  const cases = CASES_DATA_BY_LOCALE[lang]

  useEffect(() => {
    if (!open) return
    const el = dialog.current!
    el.showModal()
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    fetch(api+'/health',{cache:'no-store',signal:AbortSignal.timeout(6000)})
      .then(r=>r.json()).then(data=>setReady(data.generationConfigured)).catch(()=>setReady(false))
    return () => { el.close(); document.body.style.overflow = old }
  },[open])
  useEffect(()=>{
    const el = scroll.current
    if (open && el) {
      el.scrollTop = savedScroll.current ?? (welcome ? 0 : el.scrollHeight)
      savedScroll.current = null
    }
  },[turns,open,mode,welcome])

  async function ask(value: string, preset?: string) {
    const q = value.trim()
    if (!q || busy) return
    trackChatQuestion({ mode, preset, locale: lang })
    const turn: Turn = { q, text:'', ids:[] }
    const before = turns
    const update = () => setTurns([...before,{...turn}])
    lastInput.current = -Infinity
    setBusy(true)
    setDraft('')
    setMode('question')
    update()
    try {
      const r = await fetch(api+'/chat',{method:'POST',headers:{'Content-Type':'application/json'},
        body: JSON.stringify({q,lang,job,task,...(preset ? {preset} : {}),history:chatHistory(before),
          previous:[...before].reverse().find(item => item.ms !== undefined)?.ids[0]}),signal:AbortSignal.timeout(55000)})
      if (r.status===429) {
        turn.text=t('Лимит запросов исчерпан. Попробуйте позже или напишите в Telegram или MAX.','Limit reached. Try later or contact Ilgizar on Telegram or MAX.')
        return
      }
      if (!r.ok || !r.body) throw Error()
      const reader = r.body.pipeThrough(new TextDecoderStream()).getReader()
      let pending = ''
      while (true) {
        const {done,value} = await reader.read()
        if (done) break
        pending += value
        const parts = pending.split('\n\n')
        pending = parts.pop()!
        for (const part of parts) {
          if (!part.startsWith('data: ')) continue
          const {text,...meta} = JSON.parse(part.slice(6))
          Object.assign(turn,meta)
          if (meta.blocked) {
            turn.q = ''
            turn.ids = []
          }
          if (text && !turn.text) setAnswer(n => n + 1)
          turn.text += text || ''
          update()
        }
      }
      if (!turn.text) throw Error()
    } catch {
      turn.text += t('\nСвязь прервалась. Можно открыть проекты ниже или написать в Telegram или MAX.','\nConnection lost. Browse the projects below or contact Ilgizar on Telegram or MAX.')
      turn.action = 'discuss'
    } finally { update(); setBusy(false) }
  }

  const prompts: { id: 'first-month' | 'no-brief' | 'ai-quality' | 'rag' | 'newsroom' | 'assistant'; label: string }[] = ru
    ? [
        { id: 'first-month', label: 'С чего Илгизар начнёт первый месяц?' },
        { id: 'no-brief', label: 'Как работать без готового ТЗ?' },
        { id: 'ai-quality', label: 'Как проверить качество ответов ИИ?' },
        { id: 'rag', label: 'Где Илгизар применял RAG?' },
        { id: 'newsroom', label: 'Что Илгизар автоматизировал в редакции?' },
        { id: 'assistant', label: 'Как устроен этот ассистент?' },
      ]
    : [
        { id: 'first-month', label: 'How would Ilgizar start his first month?' },
        { id: 'no-brief', label: 'How would he work without a brief?' },
        { id: 'ai-quality', label: 'How does he check AI answer quality?' },
        { id: 'rag', label: 'Where did Ilgizar use RAG?' },
        { id: 'newsroom', label: 'What did Ilgizar automate in the newsroom?' },
        { id: 'assistant', label: 'How does this assistant work?' },
      ]
  return <>
    {!hidden && !open && <button type="button" onClick={onOpen}
      data-winter-chat={festive || undefined} className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 min-[760px]:bottom-6 sm:right-6 z-30 flex items-center gap-2 rounded-full bg-amber-400 px-4 h-11 font-bold text-sm text-slate-950 shadow-xl hover:bg-amber-300 cursor-pointer">
      <span className="relative">{festive && <Hat />}<AssistantMark size={24} inverse /></span><span className={festive ? 'sr-only sm:not-sr-only' : undefined}>{t('AI-ассистент','AI assistant')}</span>
    </button>}
    <dialog ref={dialog} onCancel={onClose} onClick={e=>{if(e.target===dialog.current)onClose()}}
      aria-label={t('Ассистент Илгизара','Portfolio assistant')}
      className="ym-hide-content fixed inset-auto bottom-3 right-3 sm:right-6 sm:bottom-6 w-[min(420px,calc(100%_-_24px))] max-w-none max-h-none m-0 overflow-hidden rounded-3xl border border-white/15 bg-[#0c1424] text-slate-100 shadow-2xl backdrop:bg-slate-950/55">
      <div className="flex flex-col h-[min(660px,calc(100dvh-24px))] text-sm">
        <header className="flex shrink-0 gap-1 sm:gap-2 px-2 sm:px-4 py-2 items-center border-b border-white/10">
          {open && !welcome ? <AssistantPortrait compact lastInput={lastInput} busy={busy} answering={busy && !!turns.at(-1)?.text} answer={answer} /> : <AssistantMark />}
          <div className="flex-1"><strong className="text-[15px] sm:text-base">{t('Ассистент Илгизара','Portfolio assistant')}</strong>
            <p className="text-xs text-slate-400">{ready?t('ИИ с поиском по проектам','AI with project search'):t('Поиск по портфолио','Portfolio search')}</p>
          </div>
          <button className="p-2 cursor-pointer" disabled={busy} aria-label={t('Начать заново','Reset')} onClick={()=>{savedScroll.current=null;setAnswer(0);setTurns([]);setMode('question');setDraft('')}}><RotateCcw size={17}/></button>
          <button className="p-2 cursor-pointer" aria-label={t('Закрыть чат','Close chat')} onClick={onClose}><X size={21}/></button>
        </header>
        <div ref={scroll} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-3 space-y-3 leading-relaxed">
          {welcome && <div className="space-y-2.5">
            {open && <AssistantPortrait lastInput={lastInput} />}
            <motion.h2 key={String(open)} initial={{opacity: .45}} animate={{opacity: 1}} transition={{duration: .6, delay: .35}} className="text-center text-xl leading-tight font-semibold tracking-tight">{t('Что хотите узнать об Илгизаре?','What would you like to know about Ilgizar?')}</motion.h2>
            <p className="text-center leading-snug text-slate-300">{t('Расскажу о проектах и подскажу, как подойти к вашей задаче.','Explore past projects and possible approaches to your task.')}</p>
            <div className="grid gap-2">{prompts.map(item=><button key={item.id} onClick={()=>ask(item.label, item.id)}
              className="flex text-left items-center justify-between px-3 py-2 rounded-xl border border-white/15 hover:border-amber-400/70 cursor-pointer">{item.label}<ArrowUpRight size={17} className="text-amber-300"/></button>)}</div>
          </div>}
          {turns.map((turn,i)=><div key={i} className="space-y-3 break-words">
            {!turn.blocked && turn.q && <p className="ml-auto w-fit max-w-[90%] max-h-32 overflow-auto rounded-2xl rounded-br-sm bg-white/10 px-4 py-2">{turn.q}</p>}
            <ChatAnswer text={turn.text || t('Ищу в проектах…','Searching…')}/>
            {turn.memory && <p className="text-xs text-slate-400">{t('История этого чата','This chat’s history')}</p>}
            {turn.text && turn.ids.slice(0,2).map(id=>{
              const project = cases.find(c=>c.id===id)
              if (!project) return null
              return <div key={id} className="rounded-xl border border-white/10 bg-white/[.03] p-3 space-y-2">
                <a href={caseLink(id,lang)} onClick={e=>{
                  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return
                  e.preventDefault()
                  savedScroll.current = scroll.current?.scrollTop ?? null
                  onClose()
                  onCase(id)
                }} className="block hover:underline">
                  <strong className="block">{project.title}</strong>
                  <span className="flex items-center gap-1 text-amber-300">{t('Открыть кейс','Open case')}<ArrowUpRight size={15}/></span>
                </a>
                <CaseActions id={id} title={project.title} locale={lang}/>
              </div>
            })}
            {turn.action && turn.text && <div className="flex flex-wrap gap-2 text-xs font-semibold">
              {turn.action==='hire' && <a className="rounded-lg px-3 py-2 bg-amber-400 text-slate-950" href="/files/resume-ilgizar-mukhamadiev.pdf" download>{t('Скачать PDF','Download PDF')}</a>}
              <a className="rounded-lg px-3 py-2 bg-cyan-300/10 text-cyan-200" href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer"
                onClick={() => trackContactClick('telegram', 'chat_action', lang)}>
                {turn.action==='hire'?t('Написать Илгизару','Message Ilgizar'):turn.action==='demo'?t('Запросить демо','Request a demo'):t('Обсудить задачу','Discuss the project')} ↗
              </a>
              <a className="rounded-lg border border-sky-400/25 bg-sky-400/10 px-3 py-2 text-sky-200" href={MAX_URL} target="_blank" rel="noopener noreferrer"
                onClick={() => trackContactClick('max', 'chat_action', lang)}>
                {t('Написать в MAX','Message on MAX')} ↗
              </a>
            </div>}
            {turn.text && turn.ms!==undefined && <details className="text-xs text-slate-400">
              <summary className="cursor-pointer">{turn.ai?t('Ответ ИИ','AI response'):t('Поиск без генерации','Search only')}</summary>
              {turn.hybrid?t('Гибридный поиск','Hybrid search'):t('По ключевым словам','Keyword search')} · {turn.ms} ms · {turn.ids.length + (turn.sources?.length ?? 0)} {t('источн.','sources')}
              {turn.sources?.map(title => <p key={title} className="mt-1">{title}</p>)}
            </details>}
          </div>)}
          {task && <div className="space-y-3">
            <h2 className="text-xl font-semibold">{t('Какую задачу хотите упростить?', 'Which task would you like to simplify?')}</h2>
            <p>{t('Расскажите, кто выполняет работу, в каких сервисах и на каком шаге теряется время. Предложу первый шаг, способ проверить результат и похожий проект, если он есть.', 'Tell me who does the work, which tools they use and where time is lost. I’ll suggest a first step, a way to measure results and a related project if available.')}</p>
            <p className="border-l-2 border-amber-400/60 pl-3 text-sm text-slate-300">{t('Например, менеджеры переносят заявки из Telegram в CRM вручную. Часть заявок теряется.', 'For example, our team copies leads from Telegram into our CRM by hand. Some leads get lost.')}</p>
            <p className="text-xs text-slate-400">{t('Не указывайте контакты, персональные и конфиденциальные данные.', 'Leave out contact details, personal data and confidential information.')}</p>
          </div>}
          {job && <p>{t('Укажите только обязанности и стек без контактов, имён и внутренних данных. Подберу проекты по совпадениям в навыках.','Enter only responsibilities and tech stack without contacts, names or internal data to find matching projects.')}</p>}
        </div>
        <form className="p-4 border-t border-white/10 space-y-3" onSubmit={e=>{e.preventDefault();ask(draft)}}>
          <p className="text-[11px] leading-snug text-slate-400">
            {t('Не указывайте контакты, персональные и конфиденциальные данные. ','Do not enter contacts, personal or confidential data. ')}
            <button type="button" onClick={onOpenPolicy} className="text-amber-300 underline decoration-amber-400/40 underline-offset-2 hover:text-amber-200 cursor-pointer">
              {t('Политика конфиденциальности','Privacy Policy')}
            </button>
          </p>
          <div className="flex justify-between gap-2 text-xs font-medium">
            <button type="button" disabled={busy} className="cursor-pointer text-amber-300" onClick={()=>{setMode(job || task ? 'question' : 'job');if(job)setDraft('');field.current?.focus()}}>
              {job || task?t('Вернуться к вопросу','Ask a question'):t('Подобрать кейсы по вакансии','Match a job description')}
            </button>
            {!job && !task && <button type="button" disabled={busy} className="cursor-pointer text-cyan-300 hover:underline"
              onClick={()=>{setMode('task');field.current?.focus()}}>
              {t('Разобрать задачу компании','Explore a business task')}
            </button>}
            {(job || task) && <span className="inline-flex items-center gap-3">
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-cyan-300"
                onClick={() => trackContactClick('telegram', 'chat_mode', lang)}>Telegram ↗</a>
              <a href={MAX_URL} target="_blank" rel="noopener noreferrer" className="text-sky-300"
                onClick={() => trackContactClick('max', 'chat_mode', lang)}>MAX ↗</a>
            </span>}
          </div>
          <div className="flex items-end rounded-xl bg-slate-950/70 border border-white/15 p-2 focus-within:border-amber-400">
            <textarea ref={field} rows={job||task?4:2} maxLength={job?5000:800} value={draft} onChange={e=>{lastInput.current = performance.now();setDraft(e.target.value)}}
              placeholder={task?t('Опишите процесс…','Describe your workflow…'):job?t('Требования вакансии','Job requirements'):t('Ваш вопрос…','Your question…')}
              onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing&&!job&&!task){e.preventDefault();ask(draft)}}}
              className="ym-disable-keys resize-none flex-1 min-w-0 p-1 bg-transparent outline-none text-base"/>
            <button aria-label={t('Отправить','Send')} disabled={busy||!draft.trim()} className="rounded-lg p-2 bg-amber-400 text-slate-950 cursor-pointer disabled:opacity-40"><ArrowUp size={19}/></button>
          </div>
        </form>
      </div>
    </dialog>
  </>
}
