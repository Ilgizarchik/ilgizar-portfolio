'use client'

import type { CaseStudy } from '@/data/cases'

interface CaseVisualPreviewProps {
  project: CaseStudy
  variant?: 'card' | 'drawer'
}

export function CaseVisualPreview({ project, variant = 'card' }: CaseVisualPreviewProps) {
  const ns = `${variant}-${project.id}`
  const accent = project.accentHex || '#fbbf24'

  const renderScene = () => {
    switch (project.id) {
      case 'ainews': {
        // 3 входящих потока -> AI Gate / Hybrid RAG (шестиугольник) -> очередь -> 5 каналов/CMS
        const inPaths = [
          'M 55 44 C 125 44, 145 78, 212 78',
          'M 42 78 L 212 78',
          'M 68 112 C 130 112, 150 78, 212 78',
        ]
        const outPaths = [
          'M 244 78 C 310 78, 330 34, 422 34',
          'M 244 78 C 312 78, 340 56, 434 56',
          'M 244 78 L 442 78',
          'M 244 78 C 312 78, 340 100, 428 100',
          'M 244 78 C 308 78, 326 122, 410 122',
        ]
        const outNodes = [
          { cx: 422, cy: 34 },
          { cx: 434, cy: 56 },
          { cx: 442, cy: 78 },
          { cx: 428, cy: 100 },
          { cx: 410, cy: 122 },
        ]
        return (
          <>
            <defs>
              <linearGradient id={`${ns}-grad`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={accent} stopOpacity="0.2" />
                <stop offset="50%" stopColor={accent} stopOpacity="0.85" />
                <stop offset="100%" stopColor={accent} stopOpacity="0.25" />
              </linearGradient>
              {inPaths.map((d, i) => (
                <path key={`def-in-${i}`} id={`${ns}-in-${i}`} d={d} />
              ))}
              {outPaths.map((d, i) => (
                <path key={`def-out-${i}`} id={`${ns}-out-${i}`} d={d} />
              ))}
            </defs>

            {/* Входящие потоки */}
            {inPaths.map((d, i) => (
              <g key={`in-${i}`}>
                <path
                  d={d}
                  stroke={accent}
                  strokeOpacity="0.22"
                  strokeWidth="1.35"
                  strokeDasharray="4 4"
                  className="animate-svg-flow"
                />
                <circle cx={i === 0 ? 55 : i === 1 ? 42 : 68} cy={i === 0 ? 44 : i === 1 ? 78 : 112} r="3.5" fill="#0f172a" stroke={accent} strokeWidth="1.4" />
                <circle r="2.2" fill="#fde68a">
                  <animateMotion dur={`${2.6 + i * 0.45}s`} repeatCount="indefinite" begin={`${i * 0.4}s`}>
                    <mpath href={`#${ns}-in-${i}`} />
                  </animateMotion>
                </circle>
              </g>
            ))}

            {/* Выходящие каналы (веер 10+ API / CMS) */}
            {outPaths.map((d, i) => (
              <g key={`out-${i}`}>
                <path
                  d={d}
                  stroke={`url(#${ns}-grad)`}
                  strokeWidth="1.45"
                  strokeDasharray="5 4"
                  className="animate-svg-flow"
                />
                <circle r="2.4" fill={accent}>
                  <animateMotion dur={`${2.4 + (i % 3) * 0.4}s`} repeatCount="indefinite" begin={`${i * 0.35}s`}>
                    <mpath href={`#${ns}-out-${i}`} />
                  </animateMotion>
                </circle>
              </g>
            ))}

            {outNodes.map((n, i) => (
              <g key={`onode-${i}`}>
                <circle cx={n.cx} cy={n.cy} r="9" fill={accent} fillOpacity="0.08" />
                <circle cx={n.cx} cy={n.cy} r="4.2" fill="#0b1120" stroke={accent} strokeWidth="1.5" />
              </g>
            ))}

            {/* Центральный узел AI Gate / Hybrid RAG */}
            <g>
              <circle cx="228" cy="78" r="28" fill={accent} fillOpacity="0.08" />
              <circle
                cx="228"
                cy="78"
                r="22"
                stroke={accent}
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeDasharray="4 4"
                className="animate-orbit-slow"
              />
              <polygon
                points="228,60 244,69 244,87 228,96 212,87 212,69"
                fill="#0b1120"
                stroke={accent}
                strokeWidth="1.8"
              />
              <circle cx="228" cy="78" r="4.5" fill={accent} />
            </g>
          </>
        )
      }

      case 'medbot': {
        // Живая аудиоволна (голос -> текст) -> узел n8n -> 3 ветви проверки -> точка записи
        const waveHeights = [14, 24, 34, 20, 38, 28, 18, 30, 16]
        const branches = [
          'M 218 76 C 266 76, 276 42, 326 42 C 372 42, 384 76, 424 76',
          'M 218 76 L 424 76',
          'M 218 76 C 266 76, 276 110, 326 110 C 372 110, 384 76, 424 76',
        ]
        return (
          <>
            <defs>
              <linearGradient id={`${ns}-grad`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={accent} stopOpacity="0.2" />
                <stop offset="55%" stopColor={accent} stopOpacity="0.85" />
                <stop offset="100%" stopColor={accent} stopOpacity="0.3" />
              </linearGradient>
              <path id={`${ns}-entry`} d="M 152 76 L 204 76" />
              {branches.map((d, i) => (
                <path key={`mdef-${i}`} id={`${ns}-br-${i}`} d={d} />
              ))}
            </defs>

            {/* Живая аудиоволна */}
            {waveHeights.map((h, i) => {
              const x = 70 + i * 9
              const y = 76 - h / 2
              return (
                <rect
                  key={`bar-${i}`}
                  x={x}
                  y={y}
                  width="3.5"
                  height={h}
                  rx="1.75"
                  fill={accent}
                  className="animate-wave-bar"
                  style={{ animationDelay: `${i * 0.12}s` }}
                />
              )
            })}

            {/* Переход в оркестратор */}
            <path d="M 152 76 L 204 76" stroke={accent} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 3" className="animate-svg-flow" />
            <circle r="2" fill="#a5f3fc">
              <animateMotion dur="1.4s" repeatCount="indefinite">
                <mpath href={`#${ns}-entry`} />
              </animateMotion>
            </circle>

            {/* 3 ветви n8n-сценария (прайс / карта выезда / слоты) */}
            {branches.map((d, i) => (
              <g key={`br-${i}`}>
                <path
                  d={d}
                  stroke={`url(#${ns}-grad)`}
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                  className="animate-svg-flow"
                />
                <circle r="2.3" fill={accent}>
                  <animateMotion dur={`${2.3 + i * 0.35}s`} repeatCount="indefinite" begin={`${i * 0.4}s`}>
                    <mpath href={`#${ns}-br-${i}`} />
                  </animateMotion>
                </circle>
              </g>
            ))}

            {/* Узел n8n */}
            <rect
              x="200"
              y="62"
              width="28"
              height="28"
              rx="7"
              transform="rotate(45 214 76)"
              fill="#0b1120"
              stroke={accent}
              strokeWidth="1.75"
            />
            <circle cx="214" cy="76" r="3.5" fill={accent} />

            {/* Промежуточные узлы проверки */}
            {[
              { cx: 326, cy: 42 },
              { cx: 326, cy: 76 },
              { cx: 326, cy: 110 },
            ].map((n, i) => (
              <circle key={`mid-${i}`} cx={n.cx} cy={n.cy} r="4" fill="#0b1120" stroke={accent} strokeWidth="1.4" />
            ))}

            {/* Финальный узел записи */}
            <circle cx="424" cy="76" r="14" fill={accent} fillOpacity="0.12" />
            <circle cx="424" cy="76" r="6.5" fill="#0b1120" stroke={accent} strokeWidth="1.8" />
            <circle cx="424" cy="76" r="2.5" fill="#a5f3fc" />
          </>
        )
      }

      case 'sales-agent': {
        // StateGraph: Scout -> Writer -> Critic -> Telegram + петля самокоррекции Critic -> Writer
        const mainPath = 'M 68 74 C 125 74, 138 48, 192 48 C 246 48, 260 84, 314 84 C 368 84, 384 56, 430 56'
        const loopPath = 'M 314 84 C 314 122, 192 122, 192 48'
        const nodes = [
          { cx: 68, cy: 74, r: 5 },
          { cx: 192, cy: 48, r: 6.5 },
          { cx: 314, cy: 84, r: 6.5 },
          { cx: 430, cy: 56, r: 5.5 },
        ]
        return (
          <>
            <defs>
              <linearGradient id={`${ns}-grad`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={accent} stopOpacity="0.2" />
                <stop offset="50%" stopColor={accent} stopOpacity="0.85" />
                <stop offset="100%" stopColor={accent} stopOpacity="0.25" />
              </linearGradient>
              <path id={`${ns}-main`} d={mainPath} />
              <path id={`${ns}-loop`} d={loopPath} />
            </defs>

            <path d={mainPath} stroke={`url(#${ns}-grad)`} strokeWidth="1.75" strokeDasharray="4 4" className="animate-svg-flow" />
            <path d={loopPath} stroke={accent} strokeOpacity="0.38" strokeWidth="1.35" strokeDasharray="3 4" className="animate-svg-flow" />

            {/* Бегущие импульсы по основному графу и петле критика */}
            <circle r="2.6" fill="#e9d5ff">
              <animateMotion dur="3.4s" repeatCount="indefinite">
                <mpath href={`#${ns}-main`} />
              </animateMotion>
            </circle>
            <circle r="2.2" fill={accent}>
              <animateMotion dur="3.4s" repeatCount="indefinite" begin="1.7s">
                <mpath href={`#${ns}-main`} />
              </animateMotion>
            </circle>
            <circle r="2" fill="#f0abfc">
              <animateMotion dur="2.6s" repeatCount="indefinite" begin="0.5s">
                <mpath href={`#${ns}-loop`} />
              </animateMotion>
            </circle>

            {nodes.map((node, i) => (
              <g key={`sa-${i}`}>
                <circle cx={node.cx} cy={node.cy} r={node.r + 9} fill={accent} fillOpacity="0.1" />
                <circle cx={node.cx} cy={node.cy} r={node.r} fill="#0b1120" stroke={accent} strokeWidth="1.75" />
                <circle cx={node.cx} cy={node.cy} r="2" fill="#e9d5ff" />
              </g>
            ))}
          </>
        )
      }

      case 'saas-hub': {
        // Multi-tenant ядро + вращающийся орбитальный контур + 6 изолированных узлов клиентов
        const spokes = [
          { d: 'M 264 74 L 116 40', cx: 116, cy: 40 },
          { d: 'M 264 74 L 414 38', cx: 414, cy: 38 },
          { d: 'M 264 74 L 102 98', cx: 102, cy: 98 },
          { d: 'M 264 74 L 424 98', cx: 424, cy: 98 },
          { d: 'M 264 74 L 176 122', cx: 176, cy: 122 },
          { d: 'M 264 74 L 358 120', cx: 358, cy: 120 },
        ]
        return (
          <>
            <defs>
              <linearGradient id={`${ns}-grad`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={accent} stopOpacity="0.25" />
                <stop offset="50%" stopColor={accent} stopOpacity="0.85" />
                <stop offset="100%" stopColor={accent} stopOpacity="0.25" />
              </linearGradient>
              {spokes.map((s, i) => (
                <path key={`shdef-${i}`} id={`${ns}-spoke-${i}`} d={s.d} />
              ))}
            </defs>

            {spokes.map((s, i) => (
              <g key={`sp-${i}`}>
                <path d={s.d} stroke={`url(#${ns}-grad)`} strokeWidth="1.4" strokeDasharray="4 4" className="animate-svg-flow" />
                <circle r="2.2" fill="#a7f3d0">
                  <animateMotion dur={`${2.2 + (i % 3) * 0.45}s`} repeatCount="indefinite" begin={`${i * 0.35}s`}>
                    <mpath href={`#${ns}-spoke-${i}`} />
                  </animateMotion>
                </circle>
                <circle cx={s.cx} cy={s.cy} r="10" fill={accent} fillOpacity="0.08" />
                <circle cx={s.cx} cy={s.cy} r="4.6" fill="#0b1120" stroke={accent} strokeWidth="1.5" />
              </g>
            ))}

            {/* Центральное Multi-tenant ядро */}
            <circle cx="264" cy="74" r="30" fill={accent} fillOpacity="0.09" />
            <circle
              cx="264"
              cy="74"
              r="22"
              stroke={accent}
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="5 5"
              className="animate-orbit-slow"
            />
            <circle cx="264" cy="74" r="10" fill="#0b1120" stroke={accent} strokeWidth="2" />
            <circle cx="264" cy="74" r="3.5" fill={accent} />
          </>
        )
      }

      case 'urfirma-ai': {
        // Поток диалога -> 3 слоя базы RAG -> быстрый импульс передачи карточки в CRM (~2 сек)
        const chatIn = 'M 64 76 Q 112 52, 160 76 T 236 76'
        const fastBeam = 'M 294 76 L 424 76'
        return (
          <>
            <defs>
              <linearGradient id={`${ns}-grad`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={accent} stopOpacity="0.2" />
                <stop offset="60%" stopColor={accent} stopOpacity="0.9" />
                <stop offset="100%" stopColor="#fef08a" stopOpacity="0.95" />
              </linearGradient>
              <path id={`${ns}-chat`} d={chatIn} />
              <path id={`${ns}-crm`} d={fastBeam} />
            </defs>

            {/* Волна входящего диалога */}
            <path d={chatIn} stroke={accent} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" className="animate-svg-flow" />
            <circle cx="64" cy="76" r="4" fill="#0b1120" stroke={accent} strokeWidth="1.5" />
            <circle r="2.2" fill="#fde68a">
              <animateMotion dur="2.5s" repeatCount="indefinite">
                <mpath href={`#${ns}-chat`} />
              </animateMotion>
            </circle>

            {/* 3 слоя индекса юридической базы (RAG) */}
            {[0, 1, 2].map((layer) => (
              <rect
                key={`rag-${layer}`}
                x={238 + layer * 6}
                y={48 + layer * 6}
                width="44"
                height="44"
                rx="8"
                fill="#0b1120"
                fillOpacity="0.88"
                stroke={accent}
                strokeOpacity={0.35 + layer * 0.25}
                strokeWidth="1.4"
              />
            ))}
            <line x1="258" y1="70" x2="282" y2="70" stroke={accent} strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="258" y1="78" x2="276" y2="78" stroke={accent} strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />

            {/* Быстрый канал передачи лида в CRM (~2 сек) */}
            <path d={fastBeam} stroke={`url(#${ns}-grad)`} strokeWidth="2" strokeDasharray="6 4" className="animate-svg-flow" />
            <circle r="2.8" fill="#fef08a">
              <animateMotion dur="1.6s" repeatCount="indefinite">
                <mpath href={`#${ns}-crm`} />
              </animateMotion>
            </circle>
            <circle r="2.2" fill={accent}>
              <animateMotion dur="1.6s" repeatCount="indefinite" begin="0.8s">
                <mpath href={`#${ns}-crm`} />
              </animateMotion>
            </circle>

            {/* Целевой узел CRM */}
            <circle cx="426" cy="76" r="16" fill={accent} fillOpacity="0.12" />
            <rect x="415" y="65" width="22" height="22" rx="6" fill="#0b1120" stroke={accent} strokeWidth="1.8" />
            <circle cx="426" cy="76" r="3.5" fill="#fef08a" />
          </>
        )
      }

      case 'drevo':
      default: {
        // Иерархический граф поколений + подсвеченный кратчайший путь BFS/DFS
        const treeEdges = [
          'M 240 28 L 152 62',
          'M 240 28 L 328 62',
          'M 152 62 L 106 100',
          'M 152 62 L 198 100',
          'M 328 62 L 282 100',
          'M 328 62 L 376 100',
          'M 198 100 L 172 132',
          'M 282 100 L 312 132',
        ]
        const bfsPath = 'M 106 100 L 152 62 L 240 28 L 328 62 L 282 100 L 312 132'
        const treeNodes = [
          { cx: 240, cy: 28, active: true },
          { cx: 152, cy: 62, active: true },
          { cx: 328, cy: 62, active: true },
          { cx: 106, cy: 100, active: true },
          { cx: 198, cy: 100, active: false },
          { cx: 282, cy: 100, active: true },
          { cx: 376, cy: 100, active: false },
          { cx: 172, cy: 132, active: false },
          { cx: 312, cy: 132, active: true },
        ]
        return (
          <>
            <defs>
              <path id={`${ns}-bfs`} d={bfsPath} />
            </defs>

            {treeEdges.map((d, i) => (
              <path key={`te-${i}`} d={d} stroke={accent} strokeOpacity="0.2" strokeWidth="1.25" />
            ))}

            {/* Подсвеченный маршрут BFS/DFS */}
            <path d={bfsPath} stroke={accent} strokeOpacity="0.8" strokeWidth="1.8" strokeDasharray="4 4" className="animate-svg-flow" />
            <circle r="3" fill="#99f6e4">
              <animateMotion dur="3.6s" repeatCount="indefinite">
                <mpath href={`#${ns}-bfs`} />
              </animateMotion>
            </circle>

            {treeNodes.map((n, i) => (
              <g key={`tn-${i}`}>
                {n.active && <circle cx={n.cx} cy={n.cy} r="10" fill={accent} fillOpacity="0.1" />}
                <circle
                  cx={n.cx}
                  cy={n.cy}
                  r={n.active ? 5 : 3.8}
                  fill="#0b1120"
                  stroke={accent}
                  strokeOpacity={n.active ? 0.95 : 0.4}
                  strokeWidth={n.active ? 1.65 : 1.2}
                />
              </g>
            ))}
          </>
        )
      }
    }
  }

  return (
    <div
      data-case-visual={project.id}
      className="relative h-full w-full overflow-hidden bg-[#040916]"
    >
      {/* Инженерная точечная сетка */}
      <div className="pointer-events-none absolute inset-0 bg-tech-dots opacity-45" />

      {/* Мягкое цветовое свечение кейса */}
      <div
        className="pointer-events-none absolute -top-12 right-8 h-44 w-44 rounded-full blur-[68px] opacity-28 transition-opacity duration-500 group-hover:opacity-50"
        style={{ backgroundColor: accent }}
      />
      <div
        className="pointer-events-none absolute -bottom-14 left-10 h-36 w-36 rounded-full blur-[60px] opacity-18"
        style={{ backgroundColor: accent }}
      />

      {/* Живая SVG-архитектура */}
      <svg
        aria-hidden="true"
        viewBox="0 0 480 180"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-85 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        preserveAspectRatio="xMidYMid slice"
      >
        {renderScene()}
      </svg>

      {/* Затемняющий градиентный scrim для высокой контрастности текста и KPI поверх схемы */}
      <div
        className={`pointer-events-none absolute inset-0 ${
          variant === 'drawer'
            ? 'bg-gradient-to-t from-[#050914] via-[#050914]/70 to-slate-950/30'
            : 'bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/20'
        }`}
      />
    </div>
  )
}
