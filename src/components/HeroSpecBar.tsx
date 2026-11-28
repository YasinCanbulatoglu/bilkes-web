import { useEffect, useState } from 'react'
import NumberFlow from '@number-flow/react'
import type { TranslationDict } from '../data/translations'

interface HeroSpecBarProps {
  t: TranslationDict
}

export function HeroSpecBar({ t }: HeroSpecBarProps) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 220)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="relative z-10 border-t border-white/15 bg-[#0b1636]/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          <div className="py-5 sm:px-5 first:sm:pl-0">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-red-400">
                {t.specNum1}
              </span>
              <span className="font-mono text-xs font-semibold text-slate-300 tabular-nums">
                <NumberFlow value={ready ? 24000 : 12000} format={{ useGrouping: true }} suffix=" RPM" />
              </span>
            </div>
            <div className="mt-1.5 font-display text-[15px] font-bold text-white">
              {t.statPcd}
            </div>
            <span className="mt-0.5 block text-xs text-slate-400">{t.statPcdDesc}</span>
          </div>

          <div className="py-5 sm:px-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-red-400">
                {t.specNum2}
              </span>
              <span className="font-mono text-xs font-semibold text-slate-300 tabular-nums">
                <NumberFlow value={ready ? 5 : 1} suffix=" CAT" />
              </span>
            </div>
            <div className="mt-1.5 font-display text-[15px] font-bold text-white">
              {t.statSectors}
            </div>
            <span className="mt-0.5 block text-xs text-slate-400">{t.statSectorsDesc}</span>
          </div>

          <div className="py-5 sm:px-5 sm:pl-0 lg:pl-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-red-400">
                {t.specNum3}
              </span>
              <span className="font-mono text-xs font-semibold text-slate-300 tabular-nums">
                <NumberFlow value={ready ? 3 : 10} prefix="±" suffix=" µm" />
              </span>
            </div>
            <div className="mt-1.5 font-display text-[15px] font-bold text-white">
              {t.statSharpen}
            </div>
            <span className="mt-0.5 block text-xs text-slate-400">{t.statSharpenDesc}</span>
          </div>

          <div className="py-5 sm:px-5 last:lg:pr-0">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-red-400">
                {t.specNum4}
              </span>
              <span className="font-mono text-xs font-semibold text-slate-300 tabular-nums">
                <NumberFlow value={ready ? 30 : 10} suffix="+" />
              </span>
            </div>
            <div className="mt-1.5 font-display text-[15px] font-bold text-white">
              {t.statExp}
            </div>
            <span className="mt-0.5 block text-xs text-slate-400">{t.statExpDesc}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
