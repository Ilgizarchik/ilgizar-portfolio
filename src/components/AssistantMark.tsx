import { useId } from 'react'

export function AssistantMark({ size = 40, inverse = false }: { size?: number; inverse?: boolean }) {
  const id = useId()
  const ink = '#091123'
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 40 40" className="shrink-0">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2=".45" y2="1">
          <stop stopColor="#ffe99c" />
          <stop offset=".55" stopColor="#ffca38" />
          <stop offset="1" stopColor="#ffa90a" />
        </linearGradient>
      </defs>
      <path fill={inverse ? ink : 'url(#' + id + ')'}
        d="M20 3C8 3 2 7.6 2 18c0 6 2 10.1 7 12.6V36a1 1 0 0 0 1.57.82L18 32h2c12 0 18-4 18-14S32 3 20 3Z" />
      <rect x="7" y="10" width="26" height="15" rx="7.5" fill={inverse ? '#ffca28' : ink} />
      <path d="M15 16v3m10-3v3" stroke={inverse ? ink : '#fff3c1'} strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  )
}
