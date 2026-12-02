import { useMemo } from 'react'
import { cn } from '@/lib/cn'

type Token = { text: string; key: string }

export function Highlight({ text, query }: { text: string; query: string }) {
  const tokens = useMemo<Token[]>(() => {
    if (!query.trim()) return [{ text, key: '0' }]
    const q = query.trim().toLowerCase()
    const lower = text.toLowerCase()
    const out: Token[] = []
    let i = 0
    const parts: { start: number; end: number }[] = []
    let idx = lower.indexOf(q)
    while (idx >= 0) {
      parts.push({ start: idx, end: idx + q.length })
      idx = lower.indexOf(q, idx + q.length)
    }
    if (!parts.length) return [{ text, key: '0' }]
    for (const p of parts) {
      if (p.start > i) out.push({ text: text.slice(i, p.start), key: `t${i}` })
      out.push({ text: text.slice(p.start, p.end), key: `m${p.start}`, })
      i = p.end
    }
    if (i < text.length) out.push({ text: text.slice(i), key: `t${i}` })
    return out
  }, [text, query])

  return (
    <>
      {tokens.map((t) => {
        const isMatch = t.key.startsWith('m')
        return (
          <span key={t.key} className={cn(isMatch && 'rounded-[2px] bg-turmeric-200 text-ink')}>
            {t.text}
          </span>
        )
      })}
    </>
  )
}
